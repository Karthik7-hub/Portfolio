import React from 'react';
import { ExternalLink, Code2 } from 'lucide-react';
import { mockProjects } from '../data/projects';
import { PaperSheet } from '../components/materials/PaperSheet';
import { PhotoPlate } from '../components/materials/PhotoPlate';

export const ProjectsScene = () => {
  return (
    <div id="work" className="projects-scene-wrapper">
      {mockProjects.map((project, index) => {
        const isInverted = index % 2 !== 0;

        return (
          <section 
            key={project.id} 
            id={`project-${project.index}`}
            className="scene-container project-single-view"
          >
            <div className="content-constrained">
              
              {/* Scene Header */}
              <div className="scene-header">
                <span className="scene-index">03 / SELECTED WORK</span>
                <span className="scene-category">
                  PROJECT {project.index} OF {project.total}
                </span>
              </div>

              {/* Composition Grid */}
              <div className={`project-layout-grid ${isInverted ? 'inverted' : ''}`}>
                
                {/* Media Plate */}
                <div style={{ order: isInverted ? 2 : 1 }}>
                  <PhotoPlate 
                    src={project.media.hero}
                    alt={project.media.alt}
                    caption={project.media.caption}
                    className="project-media-frame"
                  />
                </div>

                {/* Paper Metadata Sheet */}
                <PaperSheet 
                  variant="charcoal" 
                  className="project-meta-card"
                  style={{ order: isInverted ? 1 : 2 }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="index-label">{project.category}</span>
                    <span className="caption-text">{project.year}</span>
                  </div>

                  <div>
                    <h2 className="project-title">{project.title}</h2>
                    <p className="caption-text" style={{ marginTop: '0.25rem', color: 'var(--color-text-secondary)' }}>
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="body-regular">
                    {project.summary}
                  </p>

                  {/* Tech stack */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {project.tech.map((t) => (
                      <span key={t} className="editorial-tag">{t}</span>
                    ))}
                  </div>

                  {/* Metrics */}
                  <div className="project-metrics-row">
                    {project.metrics.map((m, i) => (
                      <div key={i} className="metric-item">
                        <span className="metric-val">{m.value}</span>
                        <span className="metric-lbl">{m.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="project-links-row">
                    <a 
                      href={project.links.demo} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="project-btn"
                    >
                      <span>Explore Prototype</span>
                      <ExternalLink size={14} />
                    </a>
                    <a 
                      href={project.links.source} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="project-btn project-btn-ghost"
                    >
                      <Code2 size={14} />
                      <span>Source</span>
                    </a>
                  </div>

                </PaperSheet>

              </div>

            </div>
          </section>
        );
      })}
    </div>
  );
};
