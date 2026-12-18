import { forwardRef, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Maximize2, Play } from 'lucide-react';
import { cardScaleVariant } from '../animations/motionVariants';

const VideoCard = forwardRef(function VideoCard({ project, onOpen }, ref) {
  const videoRef = useRef(null);
  const [isHoverPlaying, setIsHoverPlaying] = useState(false);
  const [thumbError, setThumbError] = useState(false);

  const handleMouseEnter = () => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const vid = videoRef.current;
    if (!vid) return;
    vid.currentTime = 0;
    const playPromise = vid.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => setIsHoverPlaying(true))
        .catch(() => setIsHoverPlaying(false));
    }
  };

  const handleMouseLeave = () => {
    const vid = videoRef.current;
    if (vid) {
      vid.pause();
    }
    setIsHoverPlaying(false);
  };

  const isVertical = project.aspect === 'vertical';

  return (
    <motion.article
      ref={ref}
      layout
      variants={cardScaleVariant}
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
      className="video-card"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className={`video-card-media ${isVertical ? 'is-vertical' : ''}`}
        data-cursor="video"
        role="button"
        tabIndex={0}
        aria-label={`Play ${project.title}`}
        onClick={() => onOpen(project, false)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpen(project, false);
          }
        }}
      >
        {!thumbError ? (
          <img
            src={project.thumbnail}
            alt={project.title}
            className="video-card-thumb"
            loading="lazy"
            decoding="async"
            onError={() => setThumbError(true)}
          />
        ) : (
          <div
            className="video-card-thumb"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'linear-gradient(135deg, #141621, #090a0f)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              color: 'var(--text-muted)',
            }}
          >
            {project.title}
          </div>
        )}

        <video
          ref={videoRef}
          src={project.video}
          className={`video-card-preview ${isHoverPlaying ? 'is-playing' : ''}`}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
        />

        <div className="video-card-scrim" />

        <div className="video-card-badges">
          <span className="video-category-tag">{project.category}</span>
          {project.duration && <span className="video-duration-tag">{project.duration}</span>}
        </div>

        <button
          type="button"
          className="video-play-trigger"
          aria-label={`Watch ${project.title}`}
          onClick={(e) => {
            e.stopPropagation();
            onOpen(project, false);
          }}
        >
          <Play size={22} fill="currentColor" style={{ marginLeft: '2px' }} />
        </button>
      </div>

      <div className="video-card-body">
        <div className="video-card-head">
          <div>
            <h3 className="video-card-title">{project.title}</h3>
            {project.client && (
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  color: 'var(--text-muted)',
                }}
              >
                CLIENT · {project.client}
              </span>
            )}
          </div>

          <button
            type="button"
            className="video-fullscreen-btn"
            aria-label={`Open ${project.title} in full screen`}
            title="Full-screen playback"
            onClick={() => onOpen(project, true)}
          >
            <Maximize2 size={15} />
          </button>
        </div>

        <p className="video-card-desc">{project.description}</p>
      </div>
    </motion.article>
  );
});

export default VideoCard;
