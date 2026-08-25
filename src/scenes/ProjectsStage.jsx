import React, { useRef, useLayoutEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Code2 } from 'lucide-react';
import { mockProjects } from '../data/projects';
import { PaperSheet } from '../components/materials/PaperSheet';
import { PhotoPlate } from '../components/materials/PhotoPlate';

gsap.registerPlugin(ScrollTrigger);

export const ProjectsStage = () => {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);
  const photosRef = useRef([]);
  const papersRef = useRef([]);
  const watermarksRef = useRef([]);

  const [activeProjectIndex, setActiveProjectIndex] = useState(0);

  // Scalable project catalog: filter featured projects (or slice top 3)
  const featuredProjects = mockProjects.filter((p) => p.featured !== false).slice(0, 3);
  const totalProjects = featuredProjects.length;

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Initialize physical stacking order on the table
      featuredProjects.forEach((_, i) => {
        const card = cardsRef.current[i];
        const photo = photosRef.current[i];
        const paper = papersRef.current[i];

        if (!card) return;

        if (i === 0) {
          // Top active sheet: flat, full scale, resting cleanly
          gsap.set(card, { scale: 1, yPercent: 0, opacity: 1, autoAlpha: 1, zIndex: 30 });
          if (photo) gsap.set(photo, { xPercent: 0, opacity: 1 });
          if (paper) gsap.set(paper, { xPercent: 0, rotation: 0, opacity: 1 });
        } else {
          // Inactive sheets: completely hidden underneath the stack at rest
          gsap.set(card, { scale: 0.94, yPercent: 5, opacity: 0, autoAlpha: 0, zIndex: 20 - i });
          if (photo) gsap.set(photo, { xPercent: 30, opacity: 0 });
          if (paper) gsap.set(paper, { xPercent: 15, rotation: 1.5, opacity: 0 });
        }
      });

      // 2. Master pinned GSAP timeline with generous resting plateaus
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=2000',
          pin: true,
          scrub: 0.9,
          snap: {
            snapTo: [0, 0.5, 1], // Exactly auto-positions to Project 01 (0), Project 02 (0.5), or Project 03 (1.0)
            duration: { min: 0.35, max: 0.65 },
            delay: 0.06,
            ease: 'power2.out',
            inertia: false,
          },
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            if (p < 0.33) {
              setActiveProjectIndex(0);
            } else if (p < 0.67) {
              setActiveProjectIndex(1);
            } else {
              setActiveProjectIndex(2);
            }
          },
        },
      });

      // =======================================================================
      // STAGE 1: Transition from Project 01 to Project 02 (Timeline 0.4 -> 1.6)
      // =======================================================================
      
      // Project 01 PhotoPlate exits left
      if (photosRef.current[0]) {
        tl.to(
          photosRef.current[0],
          {
            xPercent: -125,
            opacity: 0,
            duration: 1.2,
            ease: 'power1.inOut',
          },
          0.4
        );
      }

      // Project 01 Paper details follow with slight lift & tilt
      if (papersRef.current[0]) {
        tl.to(
          papersRef.current[0],
          {
            xPercent: -95,
            rotation: -2.0,
            y: -12,
            opacity: 0,
            duration: 1.2,
            ease: 'power1.inOut',
          },
          0.4
        );
      }

      // Project 01 Watermark
      if (watermarksRef.current[0]) {
        tl.to(
          watermarksRef.current[0],
          {
            xPercent: -50,
            opacity: 0,
            duration: 1.2,
            ease: 'power1.inOut',
          },
          0.4
        );
      }

      // Project 01 Container recedes
      if (cardsRef.current[0]) {
        tl.to(
          cardsRef.current[0],
          {
            scale: 0.96,
            autoAlpha: 0,
            duration: 1.2,
            ease: 'power1.inOut',
          },
          0.4
        );
      }

      // Project 02 Rises forward from underneath the stack to settle flat
      if (cardsRef.current[1]) {
        tl.to(
          cardsRef.current[1],
          {
            scale: 1.0,
            yPercent: 0,
            opacity: 1,
            autoAlpha: 1,
            duration: 1.2,
            ease: 'power1.inOut',
          },
          0.4
        );
      }

      if (photosRef.current[1]) {
        tl.to(
          photosRef.current[1],
          {
            xPercent: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'power1.inOut',
          },
          0.4
        );
      }

      if (papersRef.current[1]) {
        tl.to(
          papersRef.current[1],
          {
            xPercent: 0,
            rotation: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'power1.inOut',
          },
          0.4
        );
      }

      // =======================================================================
      // STAGE 2: Transition from Project 02 to Project 03 (Timeline 2.4 -> 3.6)
      // (Note: Project 02 has a generous resting plateau from 1.6 to 2.4)
      // =======================================================================
      
      // Project 02 PhotoPlate exits
      if (photosRef.current[1]) {
        tl.to(
          photosRef.current[1],
          {
            xPercent: -125,
            opacity: 0,
            duration: 1.2,
            ease: 'power1.inOut',
          },
          2.4
        );
      }

      // Project 02 Paper details exit
      if (papersRef.current[1]) {
        tl.to(
          papersRef.current[1],
          {
            xPercent: -95,
            rotation: 2.0,
            y: -12,
            opacity: 0,
            duration: 1.2,
            ease: 'power1.inOut',
          },
          2.4
        );
      }

      if (watermarksRef.current[1]) {
        tl.to(
          watermarksRef.current[1],
          {
            xPercent: -50,
            opacity: 0,
            duration: 1.2,
            ease: 'power1.inOut',
          },
          2.4
        );
      }

      // Project 02 Container recedes
      if (cardsRef.current[1]) {
        tl.to(
          cardsRef.current[1],
          {
            scale: 0.96,
            autoAlpha: 0,
            duration: 1.2,
            ease: 'power1.inOut',
          },
          2.4
        );
      }

      // Project 03 Rises forward to settle flat
      if (cardsRef.current[2]) {
        tl.to(
          cardsRef.current[2],
          {
            scale: 1.0,
            yPercent: 0,
            opacity: 1,
            autoAlpha: 1,
            duration: 1.2,
            ease: 'power1.inOut',
          },
          2.4
        );
      }

      if (photosRef.current[2]) {
        tl.to(
          photosRef.current[2],
          {
            xPercent: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'power1.inOut',
          },
          2.4
        );
      }

      if (papersRef.current[2]) {
        tl.to(
          papersRef.current[2],
          {
            xPercent: 0,
            rotation: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'power1.inOut',
          },
          2.4
        );
      }

      // Pad timeline end so Project 03 has its own resting plateau (3.6 -> 4.0)
      tl.set({}, {}, 4.0);

    }, containerRef);

    return () => ctx.revert();
  }, [featuredProjects.length]);

  return (
    <div id="work" ref={containerRef} className="cinematic-works-stage">
      
      {/* Top Scene Header HUD */}
      <div className="content-constrained" style={{ width: '100%', zIndex: 40 }}>
        <div className="scene-header" style={{ marginBottom: 0 }}>
          <span className="scene-index">03 / SELECTED WORKS</span>
          <span className="scene-category">ARCHIVAL PORTFOLIO</span>
        </div>
      </div>

      {/* Viewport Art-Print Stage Canvas (Shared Physical Stack Space) */}
      <div className="content-constrained works-viewport-canvas">
        {featuredProjects.map((project, index) => {
          // Layout composition: supports data override (media-left / media-right)
          const layout = project.layout || (index % 2 !== 0 ? 'media-right' : 'media-left');
          const isRight = layout === 'media-right';

          return (
            <div
              key={project.id}
              ref={(el) => (cardsRef.current[index] = el)}
              className="works-slide-isolated"
            >
              <div className={`works-cinematic-grid ${isRight ? 'layout-inverted' : ''}`}>
                
                {/* 1. LAYER ONE: PhotoPlate (Artwork Canvas & Frame) */}
                <div 
                  ref={(el) => (photosRef.current[index] = el)}
                  className="works-artwork-frame"
                  style={{ order: isRight ? 2 : 1 }}
                >
                  <div className="works-image-wrapper">
                    <img
                      src={project.media?.hero || project.media?.src}
                      alt={project.title}
                      className="works-art-image"
                      loading={index === 0 ? 'eager' : 'lazy'}
                    />
                    {project.metrics && project.metrics.length >= 2 && (
                      <div className="works-glass-plaque">
                        <span className="caption-text">
                          {project.metrics[0].label}: <strong>{project.metrics[0].value}</strong>
                        </span>
                        <span className="caption-text">
                          {project.metrics[1].label}: <strong>{project.metrics[1].value}</strong>
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* 2. LAYER TWO: Pure Editorial Typography Anchor (No enclosing card box) */}
                <div
                  ref={(el) => (papersRef.current[index] = el)}
                  className="works-typography-anchor"
                  style={{ order: isRight ? 1 : 2 }}
                >
                  {/* Layer Three: Watermark Number */}
                  <div 
                    ref={(el) => (watermarksRef.current[index] = el)}
                    className="works-corner-watermark"
                  >
                    0{index + 1}
                  </div>

                  {/* Header Row */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 5 }}>
                    <span className="index-label">PROJECT 0{index + 1} // {project.category}</span>
                    <div style={{ display: 'flex', gap: '0.5rem', zIndex: 10 }}>
                      <a 
                        href={project.links?.demo || project.liveUrl || '#'} 
                        className="works-icon-btn" 
                        title="Live Preview" 
                        target="_blank" 
                        rel="noopener noreferrer"
                      >
                        <ArrowUpRight size={15} />
                      </a>
                      <a 
                        href={project.links?.source || project.githubUrl || '#'} 
                        className="works-icon-btn" 
                        title="Source Code" 
                        target="_blank" 
                        rel="noopener noreferrer"
                      >
                        <Code2 size={15} />
                      </a>
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <div style={{ zIndex: 5 }}>
                    <h3 className="works-cinematic-title">{project.title}</h3>
                    {project.subtitle && (
                      <p className="works-cinematic-subtitle">{project.subtitle}</p>
                    )}
                  </div>

                  {/* Summary */}
                  <p className="works-body-summary" style={{ zIndex: 5 }}>
                    {project.summary}
                  </p>

                  {/* Tech Tags */}
                  <div className="works-tags-row" style={{ zIndex: 5 }}>
                    {(project.tech || project.tags || []).map((tag) => (
                      <span key={tag} className="editorial-tag">{tag}</span>
                    ))}
                  </div>

                  {/* Metrics Strip */}
                  <div className="works-metrics-strip" style={{ zIndex: 5 }}>
                    {(project.metrics || []).map((m, i) => (
                      <div key={i} className="works-metric-node">
                        <span className="works-metric-num">{m.value}</span>
                        <span className="works-metric-name">{m.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Track HUD */}
      <div className="content-constrained" style={{ width: '100%', zIndex: 40 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: '0.5rem' }}>
          <span className="caption-text">PROJECT 0{activeProjectIndex + 1} // 0{totalProjects}</span>
          <span className="caption-text">CONTINUOUS SCRUB TRACK ↓</span>
        </div>
      </div>

    </div>
  );
};
