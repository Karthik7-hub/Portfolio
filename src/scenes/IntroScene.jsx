import React from 'react';
import { motion } from 'motion/react';
import { mockProfile } from '../data/profile';
import { PhotoPlate } from '../components/materials/PhotoPlate';
import { GlassLens } from '../components/materials/GlassLens';

export const IntroScene = () => {
  const { hero } = mockProfile;

  return (
    <section id="intro" className="scene-container intro-scene">
      <div className="content-constrained intro-grid">

        {/* Left: Typography Statement */}
        <div className="intro-typography">
          <span className="intro-tagline">{hero.tagline}</span>

          <h1 className="hero-title">
            <span>{hero.statementTop}</span><br />
            <span style={{ color: 'var(--color-text-secondary)' }}>{hero.statementMid}</span><br />
            <span style={{ color: 'var(--color-text-secondary)' }}>{hero.statementAlt}</span><br />
            <span>{hero.statementBot}</span>
          </h1>

          <p className="body-large intro-lead">
            {hero.subtext}
          </p>

          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', marginTop: '1rem' }}>
            <a href="#work" className="project-btn">
              Explore Selected Work
            </a>
            <span className="caption-text">{mockProfile.availability}</span>
          </div>
        </div>

        {/* Right: Tactile Media Plate & Floating Glass Lens */}
        <div className="intro-plate-wrapper">
          <PhotoPlate
            src={hero.portrait.url}
            alt={hero.portrait.alt}
            caption={hero.portrait.caption}
            className="intro-portrait-plate"
          />

          <GlassLens className="intro-glass-badge">
            <span className="index-label">01 / ARCHIVE</span>
            <p className="body-regular" style={{ marginTop: '0.4rem', fontSize: '0.85rem' }}>
              NIT Raipur Undergraduate
            </p>
          </GlassLens>
        </div>

      </div>
    </section>
  );
};
