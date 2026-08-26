import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';

export const SkillsScene = () => {
  const { skills, profile } = usePortfolio();
  const skillList = skills && skills.length ? skills : [];
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section id="practice" className="skills-desk-stage">
      
      {/* Top Scene Header HUD */}
      <div className="content-constrained" style={{ width: '100%', zIndex: 30 }}>
        <div className="scene-header" style={{ marginBottom: 0 }}>
          <span className="scene-index">
            {profile?.sections?.practice?.index || '05'} / {profile?.sections?.practice?.header || 'PRACTICES & DISCIPLINES'}
          </span>
          <span className="scene-category">
            {profile?.sections?.practice?.category || 'TYPE SPECIMENS // DESK SURFACE'}
          </span>
        </div>
      </div>

      {/* Surface Registration Marks & Editorial Watermark */}
      <div className="desk-surface-ambient">
        <span className="desk-corner-mark top-left">+</span>
        <span className="desk-corner-mark top-right">+</span>
        <span className="desk-corner-mark bottom-left">+</span>
        <span className="desk-corner-mark bottom-right">+</span>
        <div className="desk-bg-watermark">{profile?.sections?.practice?.watermark || 'SPECIMENS'}</div>
      </div>

      {/* Main Editorial Desk Surface Canvas (Desktop only) */}
      <div className="skills-desk-surface desktop-only-skills" style={{ zIndex: hoveredId ? 60 : 10 }}>
        {skillList.map((specimen, idx) => {
          const specId = specimen.id || specimen.keyId || `specimen-${idx}`;
          const isHovered = hoveredId === specId;
          const isOtherHovered = hoveredId !== null && !isHovered;

          return (
            <div
              key={specId}
              className={`skill-specimen-piece specimen-${specimen.variant || 'bone'} ${isHovered ? 'is-active-hover' : ''} ${isOtherHovered ? 'is-dimmed' : ''}`}
              style={{
                top: specimen.top,
                left: specimen.left,
                width: specimen.width,
                '--init-rot': `${specimen.rotation}deg`,
                transform: `rotate(${specimen.rotation}deg)`,
                zIndex: isHovered ? 100 : 10 + idx,
              }}
              onMouseEnter={() => setHoveredId(specId)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => setHoveredId(hoveredId === specId ? null : specId)}
            >
              
              {/* Main Physical Paper Face */}
              <div className="specimen-paper-face">
                
                {/* Paper Header / Tag */}
                <div className="specimen-header-strip">
                  <span className="specimen-tag-code">{specimen.tag}</span>
                  <span className="specimen-pin-dot" />
                </div>

                {/* Specimen Typography Name */}
                <h3 className="specimen-name">{specimen.name}</h3>

                {/* Subtitle Annotation */}
                <p className="specimen-annotation">{specimen.annotation}</p>

                {/* Subtle Bottom Grain Rule */}
                <div className="specimen-hairline-rule" />
              </div>

              {/* Emerging Secondary Detail Slip (Slides out from underneath on hover) */}
              <div className="specimen-detail-slip">
                <div className="specimen-slip-inner">
                  <span className="specimen-category-label">{specimen.category}</span>
                  <p className="specimen-summary-text">{specimen.summary}</p>
                  
                  <div className="specimen-project-footer">
                    <span className="specimen-proj-tag">{profile?.sections?.practice?.usedInTag || 'USED IN'}</span>
                    <span className="specimen-proj-names">{specimen.projects}</span>
                  </div>
                </div>
              </div>

            </div>
          );
        })}
      </div>

      {/* Compact Mobile Skills Grid (Mobile only) */}
      <div className="mobile-skills-grid">
        {skillList.map((specimen, idx) => (
          <div
            key={specimen.id || `m-spec-${idx}`}
            className={`mobile-skill-cube specimen-${specimen.variant || 'bone'}`}
          >
            <span className="mobile-skill-name">{specimen.name}</span>
          </div>
        ))}
      </div>

      {/* Bottom Track HUD */}
      <div className="content-constrained" style={{ width: '100%', zIndex: 5 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: '0.5rem' }}>
          <span className="caption-text">
            {profile?.sections?.practice?.footer || 'CURATED ARTIFACTS'} // {skillList.length} SPECIMENS DISPERSED
          </span>
          <span className="caption-text desktop-only-skills">
            {profile?.sections?.practice?.hint || 'HOVER SPECIMEN TO REVEAL TECHNICAL SPECIFICATION ↓'}
          </span>
        </div>
      </div>

    </section>
  );
};
