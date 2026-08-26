import React, { useState, useRef } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { usePortfolio } from '../context/PortfolioContext';
import { mockWriting } from '../data/writing';

export const WritingScene = () => {
  const { writing, profile } = usePortfolio();
  const articles = (writing?.articles && writing.articles.length) ? writing.articles : mockWriting.articles;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dragDirection, setDragDirection] = useState(0);

  const total = articles.length || 1;
  const activeArticle = articles[currentIndex] || articles[0] || {};

  const goToPrev = () => {
    setDragDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const goToNext = () => {
    setDragDirection(1);
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  // Touch swipe support for mobile deck
  const touchStartXRef = useRef(null);
  const touchStartYRef = useRef(null);

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return;
    const diffX = touchStartXRef.current - e.changedTouches[0].clientX;
    const diffY = touchStartYRef.current - (e.changedTouches[0].clientY || touchStartYRef.current);
    
    // Only trigger if horizontal swipe is stronger than vertical scroll
    if (Math.abs(diffX) > 40 && Math.abs(diffX) > Math.abs(diffY)) {
      if (diffX > 0) goToNext();
      else goToPrev();
    }
    touchStartXRef.current = null;
    touchStartYRef.current = null;
  };

  return (
    <section id="writing" className="writing-single-stage">
      
      {/* Top Header */}
      <div className="content-constrained" style={{ width: '100%', zIndex: 30 }}>
        <div className="scene-header" style={{ marginBottom: 0 }}>
          <span className="scene-index">
            {profile?.sections?.writing?.index || writing?.index || '07'} / {profile?.sections?.writing?.header || 'WRITING & NOTES'}
          </span>
          <span className="scene-category">
            {profile?.sections?.writing?.category || 'LOOSE EDITORIAL SHEETS'}
          </span>
        </div>
      </div>

      {/* Main 2-Column Broadsheet Grid (Desktop) / Tactile Paper Deck (Mobile) */}
      <div className="content-constrained writing-broadsheet-layout">
        
        {/* Left Column: Section Intro & Desktop Interactive Slips List */}
        <div className="writing-index-column">
          
          <div className="writing-intro-block">
            <h2 className="writing-hero-title-compact">
              {profile?.sections?.writing?.title || 'Writing & Notes'}
            </h2>
            <p className="writing-lead-compact">
              {profile?.sections?.writing?.lead || 'Notes on systems, interfaces, experiments, and things I learned while building them.'}
            </p>
          </div>

          {/* Desktop Interactive Slips List (Hidden on Mobile) */}
          <div className="writing-slips-list desktop-only-slips">
            {articles.map((article, idx) => {
              const isActive = currentIndex === idx;

              return (
                <div
                  key={article.id || article.slug || idx}
                  className={`writing-slip-item ${isActive ? 'is-active-slip' : ''}`}
                  onMouseEnter={() => {
                    setDragDirection(idx > currentIndex ? 1 : -1);
                    setCurrentIndex(idx);
                  }}
                  onClick={() => {
                    setDragDirection(idx > currentIndex ? 1 : -1);
                    setCurrentIndex(idx);
                  }}
                >
                  <span className="slip-index-num">{article.number || `0${idx + 1}`}</span>
                  
                  <div className="slip-text-content">
                    <h4 className="slip-title-text">{article.title}</h4>
                    <span className="slip-meta-caption">
                      {article.publication} · {article.readTime}
                    </span>
                  </div>

                  <span className="slip-date-text">{article.date ? article.date.split(' ')[0] : 'Note'}</span>
                </div>
              );
            })}
          </div>

        </div>

        {/* Right Column: Physical Bone Paper Reading Folio Sheet & Tactile Deck */}
        <div 
          className="writing-folio-dock"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Stacked Underlay Shadow Sheets (Gives the physical loose deck depth on Desktop & Mobile) */}
          <div className="deck-underlay underlay-second" onClick={goToNext} aria-hidden="true" title="Click to flip sheet" />
          <div className="deck-underlay underlay-first" onClick={goToNext} aria-hidden="true" title="Click to flip sheet" />

          {/* Active Top Sheet */}
          <AnimatePresence mode="wait" custom={dragDirection}>
            <motion.div
              key={activeArticle.id || activeArticle.slug || currentIndex}
              initial={{ 
                opacity: 0, 
                x: dragDirection > 0 ? 45 : (dragDirection < 0 ? -45 : 0),
                rotate: dragDirection > 0 ? 2 : (dragDirection < 0 ? -2 : 0),
                scale: 0.96 
              }}
              animate={{ 
                opacity: 1, 
                x: 0, 
                rotate: 0,
                scale: 1 
              }}
              exit={{ 
                opacity: 0, 
                x: dragDirection > 0 ? -60 : (dragDirection < 0 ? 60 : 0),
                rotate: dragDirection > 0 ? -3.5 : (dragDirection < 0 ? 3.5 : 0),
                scale: 0.94 
              }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="writing-bone-folio-sheet"
            >
              
              {/* Folio Top Header Strip */}
              <div className="folio-header-strip">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <span className="folio-cat-stamp">{activeArticle.publication}</span>
                  <span className="folio-idx-badge">{activeArticle.number || `0${currentIndex + 1}`}</span>
                </div>
                <span className="caption-text" style={{ color: '#55555d' }}>{activeArticle.date} · {activeArticle.readTime}</span>
              </div>

              {/* Folio Article Title in Editorial Serif */}
              <h3 className="folio-title-serif">
                {activeArticle.title}
              </h3>

              {/* Folio Excerpt & Thesis */}
              <p className="folio-excerpt-body">
                {activeArticle.excerpt}
              </p>

              {/* Topic Badges */}
              <div className="folio-topics-row">
                {(activeArticle.topics || []).map((t) => (
                  <span key={t} className="folio-topic-tag">
                    {t}
                  </span>
                ))}
              </div>

              {/* Read Full Essay Action Button & Folio Deck Stepper */}
              <div className="folio-footer-action">
                <a 
                  href={activeArticle.url} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="notebook-launch-btn"
                  style={{ marginTop: 0 }}
                >
                  <span>{activeArticle.buttonText || profile?.sections?.writing?.buttonText || 'Read Full Essay'}</span>
                  <ArrowUpRight size={13} />
                </a>

                {/* Deck Stepper Controls (Desktop & Mobile) */}
                <div className="writing-stepper-control">
                  <button 
                    type="button" 
                    className="writing-step-btn" 
                    onClick={goToPrev}
                    aria-label="Previous sheet"
                    title="Previous sheet"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <span className="writing-step-indicator">
                    {currentIndex + 1} / {total}
                  </span>
                  <button 
                    type="button" 
                    className="writing-step-btn" 
                    onClick={goToNext}
                    aria-label="Next sheet"
                    title="Next sheet"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>

                <span className="caption-text desktop-only-stamp" style={{ color: '#666670' }}>
                  {profile?.sections?.writing?.articlePrefix || 'ARCHIVAL ARTICLE'} // {activeArticle.number || `0${currentIndex + 1}`}
                </span>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

      </div>

      {/* Bottom Track HUD */}
      <div className="content-constrained" style={{ width: '100%', zIndex: 30 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: '0.5rem' }}>
          <span className="caption-text">
            {profile?.sections?.writing?.footer || 'EDITORIAL ESSAYS'} // {total} SHEETS CATALOGED
          </span>
          <span className="caption-text desktop-only-stamp">
            {profile?.sections?.writing?.hint || 'HOVER ANY ARTICLE TO INSPECT FOLIO ↓'}
          </span>
        </div>
      </div>

    </section>
  );
};
