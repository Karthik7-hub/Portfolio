import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { mockExperiments } from '../data/experiments';

const AUTO_CYCLE_INTERVAL = 4000; // 4s per volume

export const LabStage = () => {
  const { lab, profile } = usePortfolio();
  const volumes = (lab?.volumes && lab.volumes.length) ? lab.volumes : mockExperiments.volumes;
  const [activeVolumeId, setActiveVolumeId] = useState(volumes[0]?.id || volumes[0]?.keyId || 'vol-01');
  const [isUserInteracting, setIsUserInteracting] = useState(false);
  const resumeTimerRef = useRef(null); // grace-period timer before auto-cycle resumes after hover
  // Ambient Archival Clock / Auto-Cycle Effect (Disabled when side menu is active <= 900px)
  useEffect(() => {
    if (isUserInteracting || !volumes.length || (typeof window !== 'undefined' && window.innerWidth <= 900)) {
      return;
    }

    const interval = setInterval(() => {
      setActiveVolumeId((currId) => {
        const currentIndex = volumes.findIndex((v) => (v.id === currId || v.keyId === currId));
        const nextIndex = (currentIndex + 1) % volumes.length;
        const nextVol = volumes[nextIndex];
        return nextVol.id || nextVol.keyId || 'vol-01';
      });
    }, AUTO_CYCLE_INTERVAL);

    return () => clearInterval(interval);
  }, [isUserInteracting, volumes]);

  // Handle user hover (prioritizes user interaction instantly)
  const handleMouseEnterVolume = (id) => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    setIsUserInteracting(true);
    setActiveVolumeId(id);
  };

  // Handle user mouse leave from shelf (grace period before auto-cycle resumes)
  const handleMouseLeaveShelf = () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      setIsUserInteracting(false);
    }, 3500);
  };

  return (
    <section id="lab" className="lab-bookshelf-stage">

      {/* Top Header HUD */}
      <div className="content-constrained" style={{ width: '100%', zIndex: 30 }}>
        <div className="scene-header" style={{ marginBottom: 0 }}>
          <span className="scene-index">
            {profile?.sections?.lab?.index || lab?.index || '06'} / {profile?.sections?.lab?.header || 'LAB & VISUAL STUDIES'}
          </span>
          <span className="scene-category">
            {profile?.sections?.lab?.category || 'ARCHIVAL NOTEBOOK VOLUMES'}
          </span>
        </div>
      </div>

      {/* Main Archival Bookshelf Stage Canvas */}
      <div
        className="content-constrained lab-shelf-viewport"
        onMouseLeave={handleMouseLeaveShelf}
      >

        {/* Mobile Volume Selector Tabs (Hidden on Desktop) */}
        <div className="mobile-lab-tabs-bar">
          {volumes.map((vol) => {
            const vId = vol.id || vol.keyId;
            const isActive = activeVolumeId === vId;
            return (
              <button
                key={`tab-${vId}`}
                type="button"
                className={`mobile-lab-tab-btn ${isActive ? 'is-active-tab' : ''}`}
                onClick={() => {
                  setIsUserInteracting(true);
                  setActiveVolumeId(vId);
                }}
              >
                <span className="mobile-tab-num">{vol.number}</span>
              </button>
            );
          })}
        </div>

        {/* Centered Archival Bookshelf Array */}
        <div className="lab-shelf-centered-array">

          {volumes.map((vol) => {
            const vId = vol.id || vol.keyId;
            const isOpen = activeVolumeId === vId;

            return (
              <div
                key={vId}
                className={`archival-book-volume volume-${vol.variant || 'charcoal'} ${isOpen ? 'is-volume-open' : 'is-volume-spine'}`}
                onMouseEnter={() => handleMouseEnterVolume(vId)}
                onClick={() => {
                  setIsUserInteracting(true);
                  setActiveVolumeId(vId);
                }}
              >

                {/* -------------------------------------------------------------
                    SPINE VIEW: Pure Horizontal Archival Case (No Vertical Text Warp)
                   ------------------------------------------------------------- */}
                <div className="book-spine-face">
                  <div className="spine-rib-band top" />

                  {/* Top: Catalog Code & Classification */}
                  <div className="spine-top-block">
                    <span className="spine-catalog-code">{vol.number}</span>
                    <span className="spine-category-stamp">{vol.category}</span>
                  </div>

                  <div className="spine-rib-band mid" />

                  {/* Center: Horizontal Natural Study Title Plate */}
                  <div className="spine-title-horizontal-block">
                    <span className="spine-study-tag">{profile?.sections?.lab?.studyTag || 'STUDY'}</span>
                    <h4 className="spine-title-text">{vol.title}</h4>
                    <span className="spine-tag-pill">{vol.tags[0]}</span>
                  </div>

                  <div className="spine-rib-band mid-lower" />

                  {/* Bottom: Year & Year Dot */}
                  <div className="spine-bottom-block">
                    <span className="spine-year-stamp">{vol.year}</span>
                    <span className="spine-tail-dot" />
                  </div>

                  <div className="spine-rib-band bottom" />
                </div>

                {/* -------------------------------------------------------------
                    OPEN NOTEBOOK SPREAD (When Volume is pulled & opened)
                   ------------------------------------------------------------- */}
                <div className="book-open-notebook">

                  {/* Left Page: Archival Mounted Plate */}
                  <div className="notebook-page-left">
                    <div className="notebook-plate-frame">
                      <img
                        src={vol.media}
                        alt={vol.title}
                        className="notebook-plate-img"
                        loading="lazy"
                      />
                      <div className="notebook-plate-caption">
                        <span className="caption-text" style={{ fontStyle: 'italic', color: '#888892' }}>
                          Fig. {vol.number} — {vol.title}
                        </span>
                        <span className="caption-text" style={{ color: '#666670' }}>{vol.year}</span>
                      </div>
                    </div>
                  </div>

                  {/* Center Gutter / Book Binding Crease */}
                  <div className="notebook-center-gutter" />

                  {/* Right Page: Research Notes & Observations (Bone Paper) */}
                  <div className="notebook-page-right">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                      <span className="index-label" style={{ color: '#55555d' }}>{vol.category}</span>
                      <span className="caption-text" style={{ color: '#55555d' }}>{vol.number}</span>
                    </div>

                    <div>
                      <h3 className="notebook-title-serif">
                        {vol.title}
                      </h3>
                    </div>

                    <p className="notebook-body-lead">
                      {vol.summary}
                    </p>

                    <div className="notebook-finding-box">
                      <span className="caption-text" style={{ color: '#55555d', fontWeight: 600 }}>{profile?.sections?.lab?.takeawayTag || 'KEY TAKEAWAY'}</span>
                      <p className="notebook-finding-text">
                        "{vol.learned}"
                      </p>
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: 'auto' }}>
                      {vol.tags.map((t) => (
                        <span key={t} className="notebook-tech-tag">
                          {t}
                        </span>
                      ))}
                    </div>

                    <a
                      href={vol.link}
                      target="_blank"
                      rel="noreferrer"
                      className="notebook-launch-btn"
                    >
                      <span>{vol.buttonText || profile?.sections?.lab?.buttonText || 'Launch Interactive Study'}</span>
                      <ArrowUpRight size={13} />
                    </a>
                  </div>

                </div>

                {/* Exposed Physical Paper Top & Side Edges */}
                <div className="book-paper-edge top" />
                <div className="book-paper-edge right" />
              </div>
            );
          })}

        </div>

        {/* Minimal Archival Shelf Line / Beam */}
        <div className="archival-shelf-beam" />
      </div>

      {/* Bottom Track HUD */}
      <div className="content-constrained" style={{ width: '100%', zIndex: 30 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: '0.65rem' }}>
          <span className="caption-text">
            {profile?.sections?.lab?.footer || 'PHYSICAL ARCHIVE'} // {volumes.length} VOLUMES
          </span>
          <span className="caption-text">
            {profile?.sections?.lab?.hint || 'HOVER OR CLICK ANY VOLUME TO INSPECT ↓'}
          </span>
        </div>
      </div>

    </section>
  );
};
