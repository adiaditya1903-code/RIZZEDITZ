import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

export const STUDIO_TIME_SLOTS = [
  '10:00 AM',
  '12:00 PM',
  '02:30 PM',
  '04:30 PM',
  '07:00 PM',
];

function getStorePath() {
  return path.resolve(process.cwd(), 'server', 'bookings.json');
}

function readStore() {
  const filePath = getStorePath();
  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed.bookings) ? parsed : { bookings: [] };
  } catch {
    return { bookings: [] };
  }
}

function writeStore(store) {
  const filePath = getStorePath();
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(store, null, 2), 'utf8');
}

function isDateSelectable(dateStr) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const [y, m, d] = dateStr.split('-').map(Number);
  const candidate = new Date(y, m - 1, d);
  if (
    candidate.getFullYear() !== y ||
    candidate.getMonth() !== m - 1 ||
    candidate.getDate() !== d
  ) {
    return false;
  }
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (candidate < today) return false;
  if (candidate.getDay() === 0) return false; // Sundays unavailable
  return true;
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => {
      try {
        const text = Buffer.concat(chunks).toString('utf8');
        resolve(text ? JSON.parse(text) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function validateBookingPayload(body) {
  const errors = {};
  if (!body.name || String(body.name).trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!body.email || !emailRegex.test(String(body.email).trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!body.projectType || !String(body.projectType).trim()) {
    errors.projectType = 'Please select a project type.';
  }
  if (!body.requirements || String(body.requirements).trim().length < 10) {
    errors.requirements = 'Please describe your editing requirements (at least 10 characters).';
  }
  if (!body.deadline || !/^\d{4}-\d{2}-\d{2}$/.test(String(body.deadline))) {
    errors.deadline = 'Please choose a project deadline.';
  }
  if (!body.date || !isDateSelectable(String(body.date))) {
    errors.date = 'Please select an available future booking date (Mon–Sat).';
  }
  if (!body.timeSlot || !STUDIO_TIME_SLOTS.includes(String(body.timeSlot))) {
    errors.timeSlot = 'Please select a valid time slot.';
  }
  return errors;
}

function attachBookingMiddleware(middlewares) {
  middlewares.use(async (req, res, next) => {
    const urlPath = (req.url || '').split('?')[0];
    if (!urlPath.startsWith('/api/bookings')) {
      next();
      return;
    }

    try {
      // GET /api/bookings -> availability map
      if (req.method === 'GET' && urlPath === '/api/bookings') {
        const store = readStore();
        const bookedSlotsByDate = {};
        for (const item of store.bookings) {
          if (item.status !== 'confirmed') continue;
          if (!bookedSlotsByDate[item.date]) {
            bookedSlotsByDate[item.date] = [];
          }
          bookedSlotsByDate[item.date].push(item.timeSlot);
        }
        sendJson(res, 200, {
          timeSlots: STUDIO_TIME_SLOTS,
          bookedSlotsByDate,
        });
        return;
      }

      // POST /api/bookings -> create new confirmed booking
      if (req.method === 'POST' && urlPath === '/api/bookings') {
        const body = await readBody(req);
        const errors = validateBookingPayload(body);
        if (Object.keys(errors).length > 0) {
          sendJson(res, 400, { error: 'Validation failed', errors });
          return;
        }

        const store = readStore();
        const conflict = store.bookings.find(
          (b) =>
            b.status === 'confirmed' &&
            b.date === body.date &&
            b.timeSlot === body.timeSlot
        );
        if (conflict) {
          sendJson(res, 409, {
            error: 'This date and time slot is already booked. Please select another slot.',
          });
          return;
        }

        const booking = {
          id: `RIZZ-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
          name: String(body.name).trim(),
          email: String(body.email).trim(),
          projectType: String(body.projectType).trim(),
          requirements: String(body.requirements).trim(),
          deadline: String(body.deadline),
          date: String(body.date),
          timeSlot: String(body.timeSlot),
          status: 'confirmed',
          createdAt: new Date().toISOString(),
        };

        store.bookings.push(booking);
        writeStore(store);
        sendJson(res, 201, { booking });
        return;
      }

      // PATCH /api/bookings/:id -> reschedule booking
      if (req.method === 'PATCH' && urlPath.startsWith('/api/bookings/')) {
        const id = decodeURIComponent(urlPath.replace('/api/bookings/', '').trim());
        const body = await readBody(req);

        if (!body.date || !isDateSelectable(String(body.date))) {
          sendJson(res, 400, { error: 'Please select an available future date (Mon–Sat).' });
          return;
        }
        if (!body.timeSlot || !STUDIO_TIME_SLOTS.includes(String(body.timeSlot))) {
          sendJson(res, 400, { error: 'Please select a valid time slot.' });
          return;
        }

        const store = readStore();
        const target = store.bookings.find((b) => b.id === id && b.status === 'confirmed');
        if (!target) {
          sendJson(res, 404, { error: 'Booking not found or already cancelled.' });
          return;
        }

        const conflict = store.bookings.find(
          (b) =>
            b.id !== id &&
            b.status === 'confirmed' &&
            b.date === body.date &&
            b.timeSlot === body.timeSlot
        );
        if (conflict) {
          sendJson(res, 409, {
            error: 'Selected reschedule slot is unavailable. Please choose another slot.',
          });
          return;
        }

        target.date = String(body.date);
        target.timeSlot = String(body.timeSlot);
        target.updatedAt = new Date().toISOString();
        writeStore(store);
        sendJson(res, 200, { booking: target });
        return;
      }

      // DELETE /api/bookings/:id -> cancel booking
      if (req.method === 'DELETE' && urlPath.startsWith('/api/bookings/')) {
        const id = decodeURIComponent(urlPath.replace('/api/bookings/', '').trim());
        const store = readStore();
        const target = store.bookings.find((b) => b.id === id && b.status === 'confirmed');
        if (!target) {
          sendJson(res, 404, { error: 'Booking not found or already cancelled.' });
          return;
        }
        target.status = 'cancelled';
        target.cancelledAt = new Date().toISOString();
        writeStore(store);
        sendJson(res, 200, { cancelled: true, id });
        return;
      }

      sendJson(res, 405, { error: 'Method not allowed' });
    } catch (err) {
      sendJson(res, 500, { error: err?.message || 'Booking server error' });
    }
  });
}

export function rizzBookingPlugin() {
  return {
    name: 'rizz-booking-api',
    configureServer(server) {
      attachBookingMiddleware(server.middlewares);
    },
    configurePreviewServer(server) {
      attachBookingMiddleware(server.middlewares);
    },
  };
}
