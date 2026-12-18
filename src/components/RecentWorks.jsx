import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Clapperboard, Film } from 'lucide-react';
import { WORK_CATEGORIES, recentWorks } from '../data/recentWorks';
import { fadeUpVariant } from '../animations/motionVariants';
import VideoCard from './VideoCard';
import VideoModal from './VideoModal';

export default function RecentWorks() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [modalState, setModalState] = useState({ project: null, startFullscreen: false });

  // Automatically include any new category added in src/data/recentWorks.js
  const categories = useMemo(() => {
    const base = [...WORK_CATEGORIES];
    recentWorks.forEach((item) => {
      if (item.category && !base.includes(item.category)) {
        base.push(item.category);
      }
    });
    return base;
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return recentWorks;
    return recentWorks.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  const handleOpenProject = (project, startFullscreen = false) => {
    setModalState({ project, startFullscreen });
  };

  const handleCloseModal = () => {
    setModalState({ project: null, startFullscreen: false });
  };

  return (
    <section id="recent-works" className="section works-section">
      <div className="container">
        <div className="works-top-bar">
          <motion.div
            className="section-header"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <h2 className="section-title">Recent Works</h2>
            <p className="section-subtitle">A collection of my latest creative projects.</p>
          </motion.div>

          <div className="works-count-pill">
            <Film size={15} color="#ff4d2e" />
            <span>
              {filteredProjects.length} {filteredProjects.length === 1 ? 'Project' : 'Projects'}
            </span>
          </div>
        </div>

        <div className="works-filters" role="tablist" aria-label="Filter projects by category">
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filter-pill ${isActive ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            );
          })}
        </div>

        {filteredProjects.length > 0 ? (
          <motion.div layout className="works-grid">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <VideoCard
                  key={project.id}
                  project={project}
                  onOpen={handleOpenProject}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="works-empty-state">
            <div className="works-empty-icon">
              <Clapperboard size={26} />
            </div>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem' }}>
              {recentWorks.length === 0
                ? 'No projects published yet'
                : `No videos in "${selectedCategory}" yet`}
            </h3>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '460px' }}>
              Add your video to <code>public/videos/</code>, thumbnail to{' '}
              <code>public/thumbnails/</code>, and register it inside{' '}
              <code>src/data/recentWorks.js</code>.
            </p>
            {selectedCategory !== 'All' && recentWorks.length > 0 && (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setSelectedCategory('All')}
              >
                Show All Projects
              </button>
            )}
          </div>
        )}
      </div>

      <VideoModal
        project={modalState.project}
        startFullscreen={modalState.startFullscreen}
        onClose={handleCloseModal}
      />
    </section>
  );
}
