import React from 'react';
import { mockExperience } from '../data/experience';

export const ExperienceScene = () => {
  return (
    <section id="experience" className="scene-container experience-scene">
      <div className="content-constrained">
        
        <div className="scene-header">
          <span className="scene-index">{mockExperience.index} / CAREER CHRONOLOGY</span>
          <span className="scene-category">Milestones & Roles</span>
        </div>

        <div style={{ marginBottom: '3rem', maxWidth: '700px' }}>
          <h2 className="section-hero-title">Experience & System Initiatives</h2>
          <p className="body-large" style={{ marginTop: '0.75rem' }}>
            {mockExperience.lead}
          </p>
        </div>

        <div className="experience-ledger">
          {mockExperience.roles.map((item, index) => (
            <div key={index} className="experience-row">
              
              {/* Year / Period */}
              <div>
                <span className="exp-year">{item.period}</span>
                <p className="caption-text" style={{ marginTop: '0.25rem' }}>{item.location}</p>
              </div>

              {/* Role & Company */}
              <div className="exp-role-heading">
                <span>{item.role}</span>
                <span className="exp-company">{item.company}</span>
              </div>

              {/* Description & Tech Highlights */}
              <div className="exp-details">
                <p className="body-regular">{item.description}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.5rem' }}>
                  {item.tech.map((t) => (
                    <span key={t} className="editorial-tag" style={{ fontSize: '0.7rem' }}>{t}</span>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
