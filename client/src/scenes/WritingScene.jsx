import React, { useState } from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { usePortfolio } from '../context/PortfolioContext';
import { mockWriting } from '../data/writing';

export const WritingScene = () => {
  const { writing } = usePortfolio();
  const articles = (writing?.articles && writing.articles.length) ? writing.articles : mockWriting.articles;
  const [activeArticleId, setActiveArticleId] = useState(articles[0]?.id || articles[0]?.slug || '01');

  const activeArticle = articles.find((a) => (a.id === activeArticleId || a.slug === activeArticleId)) || articles[0] || {};

  return (
    <section id="writing" className="writing-single-stage">
      
      {/* Top Header */}
      <div className="content-constrained" style={{ width: '100%', zIndex: 30 }}>
        <div className="scene-header" style={{ marginBottom: 0 }}>
          <span className="scene-index">07 / WRITING & NOTES</span>
          <span className="scene-category">LOOSE EDITORIAL SHEETS</span>
        </div>
      </div>

      {/* Main Single-Viewport 2-Column Broadsheet Grid */}
      <div className="content-constrained writing-broadsheet-layout">
        
        {/* Left Column: Section Intro & Interactive Article Slips Index */}
        <div className="writing-index-column">
          
          <div className="writing-intro-block">
            <h2 className="writing-hero-title-compact">Writing & Notes</h2>
            <p className="writing-lead-compact">
              Notes on systems, interfaces, experiments, and things I learned while building them.
            </p>
          </div>

          {/* Interactive Slips List */}
          <div className="writing-slips-list">
            {articles.map((article) => {
              const aId = article.id || article.slug || article._id;
              const isActive = activeArticleId === aId;

              return (
                <div
                  key={aId}
                  className={`writing-slip-item ${isActive ? 'is-active-slip' : ''}`}
                  onMouseEnter={() => setActiveArticleId(aId)}
                  onClick={() => setActiveArticleId(aId)}
                >
                  <span className="slip-index-num">{article.number}</span>
                  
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

        {/* Right Column: Physical Bone Paper Reading Folio Sheet */}
        <div className="writing-folio-dock">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeArticle.id}
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="writing-bone-folio-sheet"
            >
              
              {/* Folio Top Header Strip */}
              <div className="folio-header-strip">
                <span className="folio-cat-stamp">{activeArticle.publication}</span>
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
                {activeArticle.topics.map((t) => (
                  <span key={t} className="folio-topic-tag">
                    {t}
                  </span>
                ))}
              </div>

              {/* Read Full Essay Action Button */}
              <div className="folio-footer-action">
                <a 
                  href={activeArticle.url} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="notebook-launch-btn"
                  style={{ marginTop: 0 }}
                >
                  <span>Read Full Essay</span>
                  <ArrowUpRight size={13} />
                </a>
                <span className="caption-text" style={{ color: '#666670' }}>ARCHIVAL ARTICLE // {activeArticle.number}</span>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

      </div>

      {/* Bottom Track HUD */}
      <div className="content-constrained" style={{ width: '100%', zIndex: 30 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: '0.5rem' }}>
          <span className="caption-text">EDITORIAL ESSAYS // {mockWriting.articles.length} SHEETS CATALOGED</span>
          <span className="caption-text">HOVER ANY ARTICLE TO INSPECT FOLIO ↓</span>
        </div>
      </div>

    </section>
  );
};
