import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Maximize, Minimize, Pause, Play, Volume1, Volume2, VolumeX, X } from 'lucide-react';

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function VideoModal({ project, startFullscreen, onClose }) {
  const stageRef = useRef(null);
  const videoRef = useRef(null);
  const lastNonZeroVolumeRef = useRef(0.9);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.9);
  const [autoMutedByPolicy, setAutoMutedByPolicy] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    if (!project) return;
    setVideoError(false);
    setCurrentTime(0);
    setIsPlaying(true);
    setIsMuted(false);
    setAutoMutedByPolicy(false);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === ' ' && document.activeElement?.tagName !== 'BUTTON') {
        e.preventDefault();
        togglePlay();
      }
    };

    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    window.addEventListener('keydown', handleKey);
    document.addEventListener('fullscreenchange', handleFsChange);

    if (startFullscreen && stageRef.current?.requestFullscreen) {
      stageRef.current.requestFullscreen().catch(() => {});
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
      document.removeEventListener('fullscreenchange', handleFsChange);
    };
  }, [project, startFullscreen, onClose]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.volume = volume;
    vid.muted = isMuted;
  }, [volume, isMuted, project]);

  const attemptAutoPlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.volume = volume;
    vid.muted = isMuted;
    const playPromise = vid.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          setIsPlaying(true);
          setAutoMutedByPolicy(false);
        })
        .catch(() => {
          // Fallback if mobile/browser autoplay policy blocks unmuted playback
          vid.muted = true;
          setIsMuted(true);
          setAutoMutedByPolicy(true);
          vid.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
        });
    }
  };

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.volume = volume;
      vid.muted = isMuted;
      vid.play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          vid.muted = true;
          setIsMuted(true);
          setAutoMutedByPolicy(true);
          vid.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
        });
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (isMuted || volume === 0) {
      const restored = lastNonZeroVolumeRef.current > 0 ? lastNonZeroVolumeRef.current : 0.9;
      vid.muted = false;
      vid.volume = restored;
      setIsMuted(false);
      setVolume(restored);
      setAutoMutedByPolicy(false);
    } else {
      lastNonZeroVolumeRef.current = volume;
      vid.muted = true;
      setIsMuted(true);
    }
  };

  const handleVolumeChange = (e) => {
    const vid = videoRef.current;
    const nextVol = Number(e.target.value);
    setVolume(nextVol);
    if (nextVol > 0) {
      lastNonZeroVolumeRef.current = nextVol;
      setIsMuted(false);
      setAutoMutedByPolicy(false);
      if (vid) {
        vid.muted = false;
        vid.volume = nextVol;
      }
    } else {
      setIsMuted(true);
      if (vid) {
        vid.muted = true;
        vid.volume = 0;
      }
    }
  };

  const handleScrub = (e) => {
    const vid = videoRef.current;
    const nextTime = Number(e.target.value);
    if (!vid) return;
    vid.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const toggleFullscreen = () => {
    if (!stageRef.current) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (stageRef.current.requestFullscreen) {
      stageRef.current.requestFullscreen().catch(() => {});
    }
  };

  const effectiveVolume = isMuted ? 0 : volume;
  const VolumeIcon = effectiveVolume === 0 ? VolumeX : effectiveVolume < 0.5 ? Volume1 : Volume2;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="video-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Video player: ${project.title}`}
        >
          <motion.div
            className="video-modal-shell"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="video-modal-header">
              <div className="video-modal-title-group">
                <span className="video-category-tag">{project.category}</span>
                <h3 className="video-modal-title">{project.title}</h3>
              </div>

              <button
                type="button"
                className="video-modal-close"
                aria-label="Close video player"
                onClick={onClose}
              >
                <X size={18} />
              </button>
            </div>

            <div ref={stageRef} className="video-modal-stage">
              {!videoError ? (
                <>
                  <video
                    ref={videoRef}
                    src={project.video}
                    poster={project.thumbnail}
                    className="video-modal-player"
                    autoPlay
                    playsInline
                    muted={isMuted}
                    onClick={togglePlay}
                    onCanPlay={() => {
                      if (videoRef.current?.paused) attemptAutoPlay();
                    }}
                    onLoadedMetadata={(e) => {
                      setDuration(e.currentTarget.duration || 0);
                      e.currentTarget.volume = volume;
                    }}
                    onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onEnded={() => setIsPlaying(false)}
                    onError={() => setVideoError(true)}
                  />
                  {autoMutedByPolicy && isMuted && (
                    <button
                      type="button"
                      className="player-unmute-banner"
                      onClick={toggleMute}
                    >
                      <Volume2 size={15} />
                      <span>Tap to Enable Audio</span>
                    </button>
                  )}
                </>
              ) : (
                <div style={{ padding: '4rem 2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                  Unable to load video asset at <code>{project.video}</code>. Check that the file exists in{' '}
                  <code>public/videos/</code>.
                </div>
              )}
            </div>

            <div className="video-modal-controls">
              <button
                type="button"
                className="player-icon-btn"
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
                onClick={togglePlay}
              >
                {isPlaying ? <Pause size={16} /> : <Play size={16} />}
              </button>

              <input
                type="range"
                min={0}
                max={duration || 100}
                step={0.05}
                value={currentTime}
                onChange={handleScrub}
                className="player-scrubber"
                aria-label="Seek video timeline"
              />

              <span className="player-time">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>

              <div className="player-audio-group">
                <button
                  type="button"
                  className="player-icon-btn"
                  aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                  onClick={toggleMute}
                >
                  <VolumeIcon size={16} />
                </button>

                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={effectiveVolume}
                  onChange={handleVolumeChange}
                  className="player-volume-slider"
                  aria-label="Volume"
                />
              </div>

              <button
                type="button"
                className="player-icon-btn"
                aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                onClick={toggleFullscreen}
              >
                {isFullscreen ? <Minimize size={16} /> : <Maximize size={16} />}
              </button>
            </div>

            <div className="video-modal-footer">
              {project.description}
              {project.client && (
                <span style={{ marginLeft: '0.6rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>
                  — {project.client}
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
