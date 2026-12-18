import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState('default'); // 'default' | 'interactive' | 'video'
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!isFinePointer) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const handleMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX - 2.5}px, ${mouseY - 2.5}px, 0)`;
      }

      const target = e.target;
      if (target?.closest?.('[data-cursor="video"]')) {
        setMode('video');
      } else if (target?.closest?.('a, button, input, select, textarea, [role="button"]')) {
        setMode('interactive');
      } else {
        setMode('default');
      }
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      if (ringRef.current) {
        const half = mode === 'video' ? 34 : mode === 'interactive' ? 27 : 17;
        ringRef.current.style.transform = `translate3d(${ringX - half}px, ${ringY - half}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      cancelAnimationFrame(rafId);
      document.body.classList.remove('custom-cursor-active');
    };
  }, [mode]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        className={`studio-cursor ${
          mode === 'video' ? 'is-video' : mode === 'interactive' ? 'is-interactive' : ''
        }`}
        aria-hidden="true"
      >
        <div className="studio-cursor-ring">
          {mode === 'video' && <span className="studio-cursor-label">PLAY</span>}
        </div>
      </div>
      <div ref={dotRef} className="studio-cursor-dot" aria-hidden="true" />
    </>
  );
}
