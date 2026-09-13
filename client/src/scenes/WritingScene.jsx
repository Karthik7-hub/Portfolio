import React, { useState, useRef } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { usePortfolio } from '../context/PortfolioContext';
import { EMERGENCY_WRITING_FALLBACK } from '../data/writing';

export const WritingScene = () => {
  const { writing, profile } = usePortfolio();

  // The blog (blog.karthikvana.me) is the single source of truth.
  // Display only the latest 4-5 articles; fallback to EMERGENCY_WRITING_FALLBACK on outage.
  const rawArticles = (writing?.articles && writing.articles.length)
    ? writing.articles
    : EMERGENCY_WRITING_FALLBACK.articles;
  const articles = rawArticles.slice(0, 5);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [dragDirection, setDragDirection] = useState(0);

  const total = articles.length || 1;
  const safeCurrentIndex = Math.min(currentIndex, total - 1);
  const activeArticle = articles[safeCurrentIndex] || articles[0] || {};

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

  const activeArticleUrl = activeArticle.url || `https://blog.karthikvana.me/blog/${activeArticle.slug || ''}`;
  const activeTopics = (activeArticle.topics || activeArticle.tags || []).filter(Boolean);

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
              {profile?.sections?.writing?.lead || 'Things I build, learn, think about, and occasionally mess up.'}
            </p>
          </div>

          {/* Desktop Interactive Slips List (Hidden on Mobile) */}
          <div className="writing-slips-list desktop-only-slips">
            {articles.map((article, idx) => {
              const isActive = safeCurrentIndex === idx;
              const dynamicNumber = String(idx + 1).padStart(2, '0');

              return (
                <div
                  key={article.id || article.slug || idx}
                  className={`writing-slip-item ${isActive ? 'is-active-slip' : ''}`}
                  onMouseEnter={() => {
                    setDragDirection(idx > safeCurrentIndex ? 1 : -1);
                    setCurrentIndex(idx);
                  }}
                  onClick={() => {
                    setDragDirection(idx > safeCurrentIndex ? 1 : -1);
                    setCurrentIndex(idx);
                  }}
                >
                  <span className="slip-index-num">{dynamicNumber}</span>

                  <div className="slip-text-content">
                    <h4 className="slip-title-text">{article.title}</h4>
                    <span className="slip-meta-caption">
                      {article.publication || article.category || 'Personal'} · {article.readTime || '5 min read'}
                    </span>
                  </div>

                  <span className="slip-date-text">{article.date ? article.date.split(' ')[0] : 'Note'}</span>
                </div>
              );
            })}

            {/* View All Writing Navigation Link */}
            <div className="writing-view-all-wrap">
              <a
                href="https://blog.karthikvana.me"
                target="_blank"
                rel="noopener noreferrer"
                className="writing-view-all-link"
              >
                <span>VIEW ALL WRITING →</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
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
              key={activeArticle.id || activeArticle.slug || safeCurrentIndex}
              initial={{
                opacity: 0,
                x: dragDirection > 0 ? 45 : (dragDirection < 0 ? -45 : 0),
                rotate: dragDirection > 0 ? 2 : (dragDirection < 0 ? -2 : 0),
                scale: 0.96,
              }}
              animate={{
                opacity: 1,
                x: 0,
                rotate: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                x: dragDirection > 0 ? -60 : (dragDirection < 0 ? 60 : 0),
                rotate: dragDirection > 0 ? -3.5 : (dragDirection < 0 ? 3.5 : 0),
                scale: 0.94,
              }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="writing-bone-folio-sheet"
            >

              {/* Folio Top Header Strip */}
              <div className="folio-header-strip">
                <div className="folio-cat-group">
                  <span className="folio-cat-stamp">{activeArticle.publication || activeArticle.category || 'Personal'}</span>
                  <span className="folio-idx-badge">{String(safeCurrentIndex + 1).padStart(2, '0')}</span>
                </div>
                <span className="caption-text folio-meta-text">
                  {activeArticle.date || 'Recent'} · {activeArticle.readTime || '5 min read'}
                </span>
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
              {activeTopics.length > 0 && (
                <div className="folio-topics-row">
                  {activeTopics.map((t) => (
                    <span key={t} className="folio-topic-tag">
                      {t}
                    </span>
                  ))}
                </div>
              )}

              {/* Read Full Essay Action Button & Folio Deck Stepper */}
              <div className="folio-footer-action">
                <a
                  href={activeArticleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="notebook-launch-btn"
                  style={{ marginTop: 0 }}
                >
                  <span>READ FULL ESSAY</span>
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
                    {safeCurrentIndex + 1} / {total}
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
                  {profile?.sections?.writing?.articlePrefix || 'ARCHIVAL ARTICLE'} // {String(safeCurrentIndex + 1).padStart(2, '0')}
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <a
              href="https://blog.karthikvana.me"
              target="_blank"
              rel="noopener noreferrer"
              className="caption-text"
              style={{ textDecoration: 'none', color: 'var(--color-text-secondary)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
            >
              <span>VISIT BLOG.KARTHIKVANA.ME</span>
              <ArrowUpRight size={11} />
            </a>
            <span className="caption-text desktop-only-stamp">
              {profile?.sections?.writing?.hint || 'HOVER ANY ARTICLE TO INSPECT FOLIO ↓'}
            </span>
          </div>
        </div>
      </div>

    </section>
  );
};
