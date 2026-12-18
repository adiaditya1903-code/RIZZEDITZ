import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let frame = 0;
    const interval = setInterval(() => {
      frame += 14;
      if (frame >= 100) {
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 160);
      } else {
        setProgress(frame);
      }
    }, 28);

    return () => clearInterval(interval);
  }, [onComplete]);

  const frames = String(Math.floor((progress / 100) * 24)).padStart(2, '0');

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loader-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
          aria-label="Loading rizzEdits studio"
        >
          <motion.div
            className="loader-brand"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <span className="loader-rec-dot" />
            <span>rizzEdits</span>
          </motion.div>

          <div className="loader-track">
            <div className="loader-fill" style={{ width: `${progress}%` }} />
          </div>

          <div className="loader-timecode">
            TIMELINE INIT · 00:00:01:{frames} · {progress}%
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
