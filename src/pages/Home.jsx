import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import RecentWorks from '../components/RecentWorks';
import TimelineDivider3D from '../components/TimelineDivider3D';
import PersonalDetails from '../components/PersonalDetails';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const SECTION_THEMES = [
  { id: 'home', baseColor: '#06060b' },
  { id: 'about', baseColor: '#081226' },
  { id: 'services', baseColor: '#12121b' },
  { id: 'recent-works', baseColor: '#07050e' },
  { id: 'personal-details', baseColor: '#0d0f29' },
  { id: 'contact', baseColor: '#110820' },
];

export default function Home() {
  const [activeTheme, setActiveTheme] = useState('home');

  useEffect(() => {
    let rafId = 0;

    const updateActiveTheme = () => {
      const focalY = window.innerHeight * 0.45;
      let bestId = 'home';
      let bestDistance = Infinity;

      for (const { id } of SECTION_THEMES) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= focalY && rect.bottom >= focalY) {
          bestId = id;
          break;
        }
        const center = rect.top + rect.height / 2;
        const distance = Math.abs(center - focalY);
        if (distance < bestDistance) {
          bestDistance = distance;
          bestId = id;
        }
      }

      setActiveTheme((prev) => (prev === bestId ? prev : bestId));
    };

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        updateActiveTheme();
      });
    };

    updateActiveTheme();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('touchmove', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('touchmove', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const currentBase =
    SECTION_THEMES.find((t) => t.id === activeTheme)?.baseColor || '#06060b';

  return (
    <div className="page-shell" data-active-section={activeTheme}>
      {/* Smooth section-aware background colour & ambient lighting layers */}
      <div
        className="page-bg-transition"
        style={{ backgroundColor: currentBase }}
        aria-hidden="true"
      >
        {SECTION_THEMES.map((theme) => (
          <div
            key={theme.id}
            className={`bg-glow-layer bg-glow-${theme.id} ${
              activeTheme === theme.id ? 'is-active' : ''
            }`}
          />
        ))}
      </div>

      <div className="film-grain" aria-hidden="true" />

      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
        <RecentWorks />
        <TimelineDivider3D />
        <PersonalDetails />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
