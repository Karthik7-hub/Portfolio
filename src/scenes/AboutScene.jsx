import React from 'react';
import { mockProfile } from '../data/profile';
import { PaperSheet } from '../components/materials/PaperSheet';

export const AboutScene = () => {
  const { about } = mockProfile;

  return (
    <section id="about" className="scene-container about-scene">
      <div className="content-constrained">

        <div className="scene-header">
          <span className="scene-index">{about.index} / PERSPECTIVE</span>
          <span className="scene-category">Philosophy & Craft</span>
        </div>

        <div className="about-split">

          {/* Left Column: Editorial Lead */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            <h2 className="section-hero-title">
              Form, Precision & Interaction.
            </h2>
            <p className="editorial-lead">
              "{about.lead}"
            </p>
            {about.paragraphs.map((p, i) => (
              <p key={i} className="body-large">
                {p}
              </p>
            ))}
          </div>

          {/* Right Column: Tactile Warm Bone Paper Manifesto */}
          <PaperSheet variant="bone" className="about-paper-card">
            <div>
              <span className="index-label">CORE TENETS</span>
              <h3 className="project-title" style={{ marginTop: '0.5rem', color: '#111113' }}>
                Principles of the Physical Digital
              </h3>
            </div>

            <div className="about-tenets-grid">
              {about.tenets.map((tenet) => (
                <div key={tenet.number} className="tenet-item" style={{ borderColor: 'rgba(0,0,0,0.1)' }}>
                  <div className="tenet-header">
                    <span className="tenet-num" style={{ color: '#666670' }}>{tenet.number}</span>
                    <span className="tenet-title" style={{ color: '#111113' }}>{tenet.title}</span>
                  </div>
                  <p className="body-regular" style={{ color: '#333338' }}>
                    {tenet.description}
                  </p>
                </div>
              ))}
            </div>
          </PaperSheet>

        </div>

      </div>
    </section>
  );
};
