import React from 'react';
import { ExternalLink } from 'lucide-react';
import { mockExperiments } from '../data/experiments';
import { PhotoPlate } from '../components/materials/PhotoPlate';

export const LabScene = () => {
  return (
    <section id="lab" className="scene-container lab-scene">
      <div className="content-constrained">
        
        <div className="scene-header">
          <span className="scene-index">{mockExperiments.index} / LAB</span>
          <span className="scene-category">Visual Studies & Sketches</span>
        </div>

        <div style={{ marginBottom: '3rem', maxWidth: '640px' }}>
          <h2 className="section-hero-title">Experimental Studies</h2>
          <p className="body-large" style={{ marginTop: '0.75rem' }}>
            {mockExperiments.lead}
          </p>
        </div>

        <div className="lab-grid">
          {mockExperiments.items.map((item) => (
            <div key={item.id} className="lab-card">
              <PhotoPlate 
                src={item.media}
                alt={item.title}
                className="lab-thumb"
              />

              <div className="lab-content">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <span className="index-label">EXP {item.number}</span>
                  <span className="caption-text">{item.category}</span>
                </div>

                <h3 className="project-title" style={{ fontSize: '1.25rem' }}>
                  {item.title}
                </h3>

                <p className="body-regular" style={{ fontSize: '0.86rem' }}>
                  {item.summary}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: 'auto' }}>
                  {item.tags.map((tag) => (
                    <span key={tag} className="editorial-tag" style={{ fontSize: '0.7rem' }}>
                      {tag}
                    </span>
                  ))}
                </div>

                <a 
                  href={item.link} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="social-link-item" 
                  style={{ marginTop: '0.75rem', fontSize: '0.8rem', width: 'fit-content' }}
                >
                  <span>Launch Experiment</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
