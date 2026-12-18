import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  CalendarCheck2,
  ChevronLeft,
  ChevronRight,
  Clock,
  RefreshCw,
  Trash2,
  X,
} from 'lucide-react';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const PROJECT_TYPES = [
  'Reels & Shorts Editing',
  'Cinematic Video Editing',
  'YouTube Video Editing',
  'Promotional Video Editing',
  'Social Media Content',
  'Motion Graphics',
];

function toYMD(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatReadableDate(ymd) {
  if (!ymd) return '';
  const [y, m, d] = ymd.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

const INITIAL_FORM = {
  name: '',
  email: '',
  projectType: '',
  deadline: '',
  requirements: '',
};

export default function BookingModal({ open, onClose }) {
  const now = useMemo(() => new Date(), []);
  const todayMidnight = useMemo(
    () => new Date(now.getFullYear(), now.getMonth(), now.getDate()),
    [now]
  );
  const todayStr = useMemo(() => toYMD(todayMidnight), [todayMidnight]);

  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth());
  const [timeSlots, setTimeSlots] = useState([]);
  const [bookedSlotsByDate, setBookedSlotsByDate] = useState({});
  const [loadingAvailability, setLoadingAvailability] = useState(false);
  const [apiError, setApiError] = useState('');

  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [isRescheduling, setIsRescheduling] = useState(false);
  const [cancelledNotice, setCancelledNotice] = useState('');

  const fetchAvailability = useCallback(async () => {
    setLoadingAvailability(true);
    setApiError('');
    try {
      const res = await fetch('/api/bookings');
      if (!res.ok) {
        throw new Error('Booking service unavailable');
      }
      const data = await res.json();
      setTimeSlots(Array.isArray(data.timeSlots) ? data.timeSlots : []);
      setBookedSlotsByDate(data.bookedSlotsByDate || {});
    } catch {
      setApiError(
        'Live booking server is currently unreachable. Please start the local app server to view live availability and confirm bookings.'
      );
    } finally {
      setLoadingAvailability(false);
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    fetchAvailability();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleEsc);
    };
  }, [open, onClose, fetchAvailability]);

  const calendarCells = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < firstDay; i++) {
      cells.push(null);
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const dateObj = new Date(viewYear, viewMonth, day);
      const ymd = toYMD(dateObj);
      const isPast = dateObj < todayMidnight;
      const isSunday = dateObj.getDay() === 0;
      const bookedForDay = bookedSlotsByDate[ymd] || [];
      const isFull = timeSlots.length > 0 && bookedForDay.length >= timeSlots.length;
      cells.push({
        day,
        ymd,
        available: !isPast && !isSunday && !isFull,
        isFull,
      });
    }
    return cells;
  }, [viewYear, viewMonth, todayMidnight, bookedSlotsByDate, timeSlots]);

  const canGoPrevMonth =
    viewYear > now.getFullYear() ||
    (viewYear === now.getFullYear() && viewMonth > now.getMonth());

  const goPrevMonth = () => {
    if (!canGoPrevMonth) return;
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleSelectDate = (cell) => {
    if (!cell?.available) return;
    setSelectedDate(cell.ymd);
    setCancelledNotice('');
    setErrors((prev) => ({ ...prev, date: '' }));
    const bookedForDay = bookedSlotsByDate[cell.ymd] || [];
    if (selectedSlot && bookedForDay.includes(selectedSlot)) {
      setSelectedSlot('');
    }
  };

  const handleFieldChange = (field) => (e) => {
    const val = e.target.value;
    setForm((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const next = {};
    if (!selectedDate) {
      next.date = 'Please choose an available date.';
    }
    if (!selectedSlot) {
      next.timeSlot = 'Please choose an available time slot.';
    }
    if (!isRescheduling) {
      if (!form.name.trim() || form.name.trim().length < 2) {
        next.name = 'Please enter your name (at least 2 characters).';
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        next.email = 'Please enter a valid email address.';
      }
      if (!form.projectType) {
        next.projectType = 'Please select a project type.';
      }
      if (!form.deadline) {
        next.deadline = 'Please select your project deadline.';
      }
      if (!form.requirements.trim() || form.requirements.trim().length < 10) {
        next.requirements = 'Please describe your editing requirements (at least 10 characters).';
      }
    }
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const endpoint =
        isRescheduling && confirmedBooking
          ? `/api/bookings/${encodeURIComponent(confirmedBooking.id)}`
          : '/api/bookings';
      const method = isRescheduling && confirmedBooking ? 'PATCH' : 'POST';
      const payload =
        isRescheduling && confirmedBooking
          ? { date: selectedDate, timeSlot: selectedSlot }
          : {
              ...form,
              date: selectedDate,
              timeSlot: selectedSlot,
            };

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        setApiError(data.error || 'Could not confirm booking. Please try again.');
        await fetchAvailability();
        return;
      }

      setConfirmedBooking(data.booking);
      setIsRescheduling(false);
      setCancelledNotice('');
      await fetchAvailability();
    } catch {
      setApiError('Unable to reach the booking server. Your booking was not saved.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleStartReschedule = () => {
    if (!confirmedBooking) return;
    setIsRescheduling(true);
    setSelectedDate(confirmedBooking.date);
    setSelectedSlot('');
    setErrors({});
    setApiError('');
  };

  const handleCancelBooking = async () => {
    if (!confirmedBooking) return;
    setSubmitting(true);
    setApiError('');
    try {
      const res = await fetch(
        `/api/bookings/${encodeURIComponent(confirmedBooking.id)}`,
        { method: 'DELETE' }
      );
      const data = await res.json();
      if (!res.ok) {
        setApiError(data.error || 'Failed to cancel booking.');
        return;
      }
      const cancelledId = confirmedBooking.id;
      setConfirmedBooking(null);
      setIsRescheduling(false);
      setSelectedDate('');
      setSelectedSlot('');
      setForm(INITIAL_FORM);
      setCancelledNotice(`Booking ${cancelledId} has been cancelled and the time slot is now released.`);
      await fetchAvailability();
    } catch {
      setApiError('Unable to reach the booking server to cancel this booking.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleBookAnother = () => {
    setConfirmedBooking(null);
    setIsRescheduling(false);
    setSelectedDate('');
    setSelectedSlot('');
    setForm(INITIAL_FORM);
    setErrors({});
    setCancelledNotice('');
  };

  const bookedForSelectedDate = selectedDate ? bookedSlotsByDate[selectedDate] || [] : [];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="booking-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Calendar-Based Project Booking"
        >
          <motion.div
            className="booking-modal-shell"
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="booking-modal-header">
              <div className="booking-modal-title-wrap">
                <span className="booking-modal-badge">
                  <Calendar size={14} />
                  <span>CALENDAR PROJECT BOOKING</span>
                </span>
                <h3 className="booking-modal-title">
                  {confirmedBooking && !isRescheduling
                    ? 'Booking Confirmed'
                    : isRescheduling
                    ? 'Reschedule Your Booking'
                    : 'Book Your Project'}
                </h3>
              </div>

              <button
                type="button"
                className="video-modal-close"
                aria-label="Close booking modal"
                onClick={onClose}
              >
                <X size={18} />
              </button>
            </div>

            <div className="booking-modal-body">
              {apiError && (
                <div className="form-feedback is-error" style={{ marginBottom: '1rem' }} role="alert">
                  <p>{apiError}</p>
                </div>
              )}

              {cancelledNotice && (
                <div className="form-feedback is-info" style={{ marginBottom: '1rem' }} role="status">
                  <p>{cancelledNotice}</p>
                </div>
              )}

              {confirmedBooking && !isRescheduling ? (
                <div className="booking-confirmation-card">
                  <div className="booking-confirm-top">
                    <span className="booking-confirm-icon">
                      <CalendarCheck2 size={24} />
                    </span>
                    <div>
                      <span className="booking-ref-pill">REF · {confirmedBooking.id}</span>
                      <h4 className="booking-confirm-heading">Your studio session is scheduled.</h4>
                    </div>
                  </div>

                  <div className="booking-summary-grid">
                    <div className="booking-summary-item">
                      <span className="booking-summary-label">Selected Date</span>
                      <span className="booking-summary-value">
                        {formatReadableDate(confirmedBooking.date)}
                      </span>
                    </div>
                    <div className="booking-summary-item">
                      <span className="booking-summary-label">Time Slot</span>
                      <span className="booking-summary-value">{confirmedBooking.timeSlot}</span>
                    </div>
                    <div className="booking-summary-item">
                      <span className="booking-summary-label">Client</span>
                      <span className="booking-summary-value">{confirmedBooking.name}</span>
                    </div>
                    <div className="booking-summary-item">
                      <span className="booking-summary-label">Email</span>
                      <span className="booking-summary-value">{confirmedBooking.email}</span>
                    </div>
                    <div className="booking-summary-item">
                      <span className="booking-summary-label">Project Type</span>
                      <span className="booking-summary-value">{confirmedBooking.projectType}</span>
                    </div>
                    <div className="booking-summary-item">
                      <span className="booking-summary-label">Project Deadline</span>
                      <span className="booking-summary-value">
                        {formatReadableDate(confirmedBooking.deadline)}
                      </span>
                    </div>
                  </div>

                  <div className="booking-summary-req">
                    <span className="booking-summary-label">Editing Requirements</span>
                    <p>{confirmedBooking.requirements}</p>
                  </div>

                  <div className="booking-confirm-actions">
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={handleStartReschedule}
                      disabled={submitting}
                    >
                      <RefreshCw size={15} />
                      Reschedule
                    </button>

                    <button
                      type="button"
                      className="btn-booking-cancel"
                      onClick={handleCancelBooking}
                      disabled={submitting}
                    >
                      <Trash2 size={15} />
                      Cancel Booking
                    </button>

                    <button
                      type="button"
                      className="btn-booking-primary"
                      onClick={handleBookAnother}
                      disabled={submitting}
                      style={{ marginLeft: 'auto' }}
                    >
                      New Booking
                    </button>
                  </div>
                </div>
              ) : (
                <form className="booking-grid" onSubmit={handleSubmit} noValidate>
                  {/* Left: Calendar + Time Slots */}
                  <div className="booking-calendar-panel">
                    <div className="booking-cal-header">
                      <button
                        type="button"
                        className="booking-cal-nav"
                        onClick={goPrevMonth}
                        disabled={!canGoPrevMonth}
                        aria-label="Previous month"
                      >
                        <ChevronLeft size={17} />
                      </button>
                      <span className="booking-cal-month">
                        {MONTHS[viewMonth]} {viewYear}
                      </span>
                      <button
                        type="button"
                        className="booking-cal-nav"
                        onClick={goNextMonth}
                        aria-label="Next month"
                      >
                        <ChevronRight size={17} />
                      </button>
                    </div>

                    <div className="booking-cal-weekdays">
                      {WEEKDAYS.map((day) => (
                        <span key={day}>{day}</span>
                      ))}
                    </div>

                    <div className="booking-cal-days">
                      {calendarCells.map((cell, idx) =>
                        cell ? (
                          <button
                            key={cell.ymd}
                            type="button"
                            disabled={!cell.available}
                            className={`booking-cal-day ${
                              selectedDate === cell.ymd ? 'is-selected' : ''
                            } ${cell.available ? 'is-available' : 'is-unavailable'}`}
                            onClick={() => handleSelectDate(cell)}
                            aria-label={`${formatReadableDate(cell.ymd)}${
                              cell.available ? ' available' : ' unavailable'
                            }`}
                          >
                            {cell.day}
                          </button>
                        ) : (
                          <span key={`empty-${idx}`} aria-hidden="true" />
                        )
                      )}
                    </div>

                    <div className="booking-cal-legend">
                      <span>
                        <i className="legend-dot is-avail" /> Available
                      </span>
                      <span>
                        <i className="legend-dot is-sel" /> Selected
                      </span>
                      <span>
                        <i className="legend-dot is-unavail" /> Unavailable
                      </span>
                    </div>

                    {errors.date && <span className="form-error">{errors.date}</span>}

                    <div className="booking-slots-block">
                      <div className="booking-slots-title">
                        <Clock size={14} color="#a78bfa" />
                        <span>
                          {selectedDate
                            ? `Available Slots · ${formatReadableDate(selectedDate)}`
                            : 'Select a date to view available slots'}
                        </span>
                      </div>

                      {loadingAvailability ? (
                        <div className="booking-slots-hint">Loading live availability...</div>
                      ) : selectedDate ? (
                        <div className="booking-slots-grid">
                          {timeSlots.map((slot) => {
                            const isBooked = bookedForSelectedDate.includes(slot);
                            const isChosen = selectedSlot === slot;
                            return (
                              <button
                                key={slot}
                                type="button"
                                disabled={isBooked}
                                className={`booking-slot-btn ${isChosen ? 'is-selected' : ''} ${
                                  isBooked ? 'is-booked' : ''
                                }`}
                                onClick={() => {
                                  setSelectedSlot(slot);
                                  setErrors((prev) => ({ ...prev, timeSlot: '' }));
                                }}
                              >
                                <span>{slot}</span>
                                {isBooked && <span className="slot-booked-tag">Booked</span>}
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="booking-slots-hint">
                          Mon–Sat dates are open for studio project bookings.
                        </div>
                      )}

                      {errors.timeSlot && <span className="form-error">{errors.timeSlot}</span>}
                    </div>
                  </div>

                  {/* Right: Project Details Form */}
                  <div className="booking-form-panel">
                    {isRescheduling && confirmedBooking ? (
                      <div className="booking-reschedule-note">
                        <p>
                          Rescheduling <strong>{confirmedBooking.id}</strong> for{' '}
                          <strong>{confirmedBooking.name}</strong> ({confirmedBooking.projectType}).
                          Pick a new available date and time slot on the left.
                        </p>
                      </div>
                    ) : (
                      <>
                        <div className="form-row-two">
                          <div className="form-field">
                            <label htmlFor="booking-name" className="form-label">
                              Name
                            </label>
                            <input
                              id="booking-name"
                              type="text"
                              className={`form-input ${errors.name ? 'has-error' : ''}`}
                              placeholder="Alex Rivera"
                              value={form.name}
                              onChange={handleFieldChange('name')}
                            />
                            {errors.name && <span className="form-error">{errors.name}</span>}
                          </div>

                          <div className="form-field">
                            <label htmlFor="booking-email" className="form-label">
                              Email Address
                            </label>
                            <input
                              id="booking-email"
                              type="email"
                              className={`form-input ${errors.email ? 'has-error' : ''}`}
                              placeholder="alex@studio.com"
                              value={form.email}
                              onChange={handleFieldChange('email')}
                            />
                            {errors.email && <span className="form-error">{errors.email}</span>}
                          </div>
                        </div>

                        <div className="form-row-two">
                          <div className="form-field">
                            <label htmlFor="booking-type" className="form-label">
                              Project Type
                            </label>
                            <select
                              id="booking-type"
                              className={`form-select ${errors.projectType ? 'has-error' : ''}`}
                              value={form.projectType}
                              onChange={handleFieldChange('projectType')}
                            >
                              <option value="">Select project type...</option>
                              {PROJECT_TYPES.map((type) => (
                                <option key={type} value={type}>
                                  {type}
                                </option>
                              ))}
                            </select>
                            {errors.projectType && (
                              <span className="form-error">{errors.projectType}</span>
                            )}
                          </div>

                          <div className="form-field">
                            <label htmlFor="booking-deadline" className="form-label">
                              Project Deadline
                            </label>
                            <input
                              id="booking-deadline"
                              type="date"
                              min={todayStr}
                              className={`form-input ${errors.deadline ? 'has-error' : ''}`}
                              value={form.deadline}
                              onChange={handleFieldChange('deadline')}
                            />
                            {errors.deadline && (
                              <span className="form-error">{errors.deadline}</span>
                            )}
                          </div>
                        </div>

                        <div className="form-field">
                          <label htmlFor="booking-req" className="form-label">
                            Video Editing Requirements
                          </label>
                          <textarea
                            id="booking-req"
                            rows={4}
                            className={`form-textarea ${errors.requirements ? 'has-error' : ''}`}
                            placeholder="Share footage details, style references, target aspect ratio, and deliverables..."
                            value={form.requirements}
                            onChange={handleFieldChange('requirements')}
                          />
                          {errors.requirements && (
                            <span className="form-error">{errors.requirements}</span>
                          )}
                        </div>
                      </>
                    )}

                    <div className="booking-submit-row">
                      {isRescheduling && (
                        <button
                          type="button"
                          className="btn-secondary"
                          onClick={() => setIsRescheduling(false)}
                          disabled={submitting}
                        >
                          Back
                        </button>
                      )}
                      <button
                        type="submit"
                        className="btn-booking-primary"
                        disabled={submitting || Boolean(apiError && timeSlots.length === 0)}
                      >
                        <Calendar size={16} />
                        {submitting
                          ? 'Saving...'
                          : isRescheduling
                          ? 'Confirm Reschedule'
                          : 'Confirm Booking'}
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
