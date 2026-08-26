import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, Code2, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { usePortfolio } from '../context/PortfolioContext';

const ITEM_WIDTH = 54; // exact width in px of each indicator slot

export const ProjectsStage = () => {
  const { projects, profile } = usePortfolio();
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [dragDirection, setDragDirection] = useState(0);
  const trackRef = useRef(null);

  // Scalable project catalog: filter featured projects (or slice top 3)
  const featuredProjects = (projects || []).filter((p) => p.featured !== false).slice(0, 3);
  const totalProjects = featuredProjects.length || 3;
  const maxDragX = (totalProjects - 1) * ITEM_WIDTH;

  const currentProject = featuredProjects[activeProjectIndex] || featuredProjects[0] || {};
  const isRight = activeProjectIndex % 2 !== 0;

  const goToPrev = () => {
    setDragDirection(-1);
    setActiveProjectIndex((prev) => (prev > 0 ? prev - 1 : totalProjects - 1));
  };

  const goToNext = () => {
    setDragDirection(1);
    setActiveProjectIndex((prev) => (prev < totalProjects - 1 ? prev + 1 : 0));
  };

  // Touch swipe support for mobile
  const touchStartXRef = useRef(null);
  const touchStartYRef = useRef(null);

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    const deltaY = e.changedTouches[0].clientY - touchStartYRef.current;
    touchStartXRef.current = null;
    touchStartYRef.current = null;

    // Only trigger if horizontal swipe is prominent (> 45px) and greater than vertical scroll
    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
      if (deltaX < 0) {
        goToNext();
      } else {
        goToPrev();
      }
    }
  };

  // Keyboard navigation: Left and Right arrow keys cycle through projects
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') goToPrev();
      if (e.key === 'ArrowRight') goToNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [totalProjects]);

  // Live real-time response while grabbing and moving the pill
  const handlePillDrag = (_, info) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const relativeX = info.point.x - rect.left - 25; // 25px offset = half of 50px pill width
    const rawIndex = Math.round(relativeX / ITEM_WIDTH);
    const clampedIndex = Math.max(0, Math.min(totalProjects - 1, rawIndex));

    if (clampedIndex !== activeProjectIndex) {
      setDragDirection(clampedIndex > activeProjectIndex ? 1 : -1);
      setActiveProjectIndex(clampedIndex);
    }
  };

  const handlePillDragEnd = (_, info) => {
    handlePillDrag(_, info);
  };

  return (
    <section id="work" className="cinematic-works-carousel-section">

      {/* Top Scene Header HUD */}
      <div className="content-constrained" style={{ width: '100%', zIndex: 40 }}>
        <div className="scene-header" style={{ marginBottom: 0 }}>
          <span className="scene-index">
            {profile?.sections?.work?.index || '03'} / {profile?.sections?.work?.header || 'SELECTED WORKS'}
          </span>
          <span className="scene-category">
            {profile?.sections?.work?.category || 'FEATURED MONOGRAPH'} // 0{activeProjectIndex + 1} OF 0{totalProjects}
          </span>
        </div>
      </div>

      {/* Main Viewport Stage Carousel Frame */}
      <div
        className="content-constrained works-carousel-viewport"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <AnimatePresence mode="wait" custom={dragDirection}>
          <motion.div
            key={currentProject._id || currentProject.slug || activeProjectIndex}
            initial={{ opacity: 0, x: dragDirection > 0 ? 40 : -40, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: dragDirection > 0 ? -40 : 40, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="works-carousel-slide"
          >
            <div className={`works-cinematic-grid ${isRight ? 'layout-inverted' : ''}`}>

              {/* 1. LAYER ONE: PhotoPlate (Artwork Canvas & Frame) */}
              <div
                className="works-artwork-frame"
                style={{ order: isRight ? 2 : 1 }}
              >
                <div className="works-image-wrapper">
                  <img
                    src={currentProject.media?.hero || currentProject.media?.src || 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80'}
                    alt={currentProject.title}
                    className="works-art-image"
                    draggable={false}
                  />
                  {currentProject.metrics && currentProject.metrics.length >= 2 && (
                    <div className="works-glass-plaque">
                      <span className="caption-text">
                        {currentProject.metrics[0].label}: <strong>{currentProject.metrics[0].value}</strong>
                      </span>
                      <span className="caption-text">
                        {currentProject.metrics[1].label}: <strong>{currentProject.metrics[1].value}</strong>
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* 2. LAYER TWO: Pure Editorial Typography Anchor */}
              <div
                className="works-typography-anchor"
                style={{ order: isRight ? 1 : 2 }}
              >
                {/* Watermark Number */}
                <div className="works-corner-watermark">
                  0{activeProjectIndex + 1}
                </div>

                {/* Header Row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 5 }}>
                  <span className="index-label">PROJECT 0{activeProjectIndex + 1} // {currentProject.category}</span>
                  <div style={{ display: 'flex', gap: '0.5rem', zIndex: 10 }}>
                    {currentProject.links?.demo && (
                      <a
                        href={currentProject.links.demo}
                        className="works-icon-btn"
                        title="Live Preview"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ArrowUpRight size={15} />
                      </a>
                    )}
                    {currentProject.links?.source && (
                      <a
                        href={currentProject.links.source}
                        className="works-icon-btn"
                        title="Source Code"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Code2 size={15} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Title & Subtitle */}
                <div style={{ zIndex: 5 }}>
                  <h3 className="works-cinematic-title">{currentProject.title}</h3>
                  {currentProject.subtitle && (
                    <p className="works-cinematic-subtitle">{currentProject.subtitle}</p>
                  )}
                </div>

                {/* Summary */}
                <p className="works-body-summary" style={{ zIndex: 5 }}>
                  {currentProject.summary}
                </p>

                {/* Tech Tags */}
                <div className="works-tags-row" style={{ zIndex: 5 }}>
                  {(currentProject.tech || currentProject.tags || []).map((tag) => (
                    <span key={tag} className="editorial-tag">{tag}</span>
                  ))}
                </div>

                {/* Metrics Strip */}
                <div className="works-metrics-strip" style={{ zIndex: 5 }}>
                  {(currentProject.metrics || []).map((m, i) => (
                    <div key={i} className="works-metric-node">
                      <span className="works-metric-num">{m.value}</span>
                      <span className="works-metric-name">{m.label}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Center Dock: Step Buttons & Grabbable Active Pill Track */}
      <div className="content-constrained works-bottom-dock-container">

        <div className="works-pill-dock">
          {/* [ ← Prev ] Button */}
          <button
            type="button"
            className="dock-step-btn"
            onClick={goToPrev}
            aria-label="Previous project"
          >
            <ChevronLeft size={15} />
            <span>Prev</span>
          </button>

          {/* Draggable Numbered Capsule Track */}
          <div
            ref={trackRef}
            className="dock-grabbable-track"
            style={{ width: `${totalProjects * ITEM_WIDTH}px` }}
          >
            {/* Background Slots for 01, 02, 03 */}
            <div className="dock-track-slots">
              {featuredProjects.map((proj, idx) => (
                <button
                  key={proj._id || proj.slug || idx}
                  type="button"
                  className="dock-track-slot-btn"
                  style={{ width: `${ITEM_WIDTH}px` }}
                  onClick={() => {
                    setDragDirection(idx > activeProjectIndex ? 1 : -1);
                    setActiveProjectIndex(idx);
                  }}
                  aria-label={`Jump to project 0${idx + 1}`}
                >
                  <span className="dock-slot-dot" />
                  <span className="dock-slot-num">0{idx + 1}</span>
                </button>
              ))}
            </div>

            {/* Draggable Active Capsule Pill (Grab & Move) */}
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: maxDragX }}
              dragElastic={0.12}
              dragMomentum={false}
              onDrag={handlePillDrag}
              onDragEnd={handlePillDragEnd}
              animate={{ x: activeProjectIndex * ITEM_WIDTH }}
              transition={{ type: 'spring', stiffness: 480, damping: 32 }}
              className="dock-grabbable-active-pill"
              title="Grab and drag to switch projects"
            >
              <span className="dock-pill-active-dot" />
              <span className="dock-pill-active-num">0{activeProjectIndex + 1}</span>
            </motion.div>
          </div>

          {/* [ Next → ] Button */}
          <button
            type="button"
            className="dock-step-btn"
            onClick={goToNext}
            aria-label="Next project"
          >
            <span>Next</span>
            <ChevronRight size={15} />
          </button>
        </div>

      </div>

      {/* Bottom Track HUD (Consistent Footer) */}
      <div className="content-constrained" style={{ width: '100%', zIndex: 30, marginTop: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: '0.5rem' }}>
          <span className="caption-text">
            {profile?.sections?.work?.footer || '03 // FEATURED MONOGRAPH'} // 0{activeProjectIndex + 1} OF 0{totalProjects}
          </span>
          <span className="caption-text">
            {profile?.sections?.work?.hint || 'DRAG CAPSULE OR CLICK TO NAVIGATE ↓'}
          </span>
        </div>
      </div>

    </section>
  );
};
