import React, { useRef, useLayoutEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Code2 } from 'lucide-react';
import { mockProjects } from '../data/projects';

gsap.registerPlugin(ScrollTrigger);

export const ProjectsStage = () => {
  const containerRef = useRef(null);
  const slide1Ref = useRef(null);
  const slide2Ref = useRef(null);
  const slide3Ref = useRef(null);

  const [activeProjectIndex, setActiveProjectIndex] = useState(0);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Initialize isolated slide positions
      gsap.set(slide1Ref.current, { xPercent: 0, opacity: 1, autoAlpha: 1 });
      gsap.set(slide2Ref.current, { xPercent: 100, opacity: 0, autoAlpha: 0 });
      gsap.set(slide3Ref.current, { xPercent: 100, opacity: 0, autoAlpha: 0 });

      // Master fluid pinned GSAP timeline with auto-positioner snap
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=1900',
          pin: true,
          scrub: 0.9, // Buttery smooth momentum damping
          snap: {
            snapTo: [0, 0.5, 1], // Smoothly auto-positions to Project 01 (0), Project 02 (0.5), or Project 03 (1.0)
            duration: { min: 0.3, max: 0.65 },
            delay: 0.08,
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

      // -----------------------------------------------------------------------
      // STAGE 1: 0.0 -> 1.0 (Scroll 0% to 50%) -> Project 01 to Project 02
      // Responds instantly on the very first pixel of scroll (time 0)
      // -----------------------------------------------------------------------
      tl.to(
        slide1Ref.current,
        {
          xPercent: -100,
          opacity: 0,
          scale: 0.95,
          autoAlpha: 0,
          duration: 1.0,
          ease: 'power1.inOut',
        },
        0
      );

      tl.fromTo(
        slide2Ref.current,
        {
          xPercent: 100,
          opacity: 0,
          scale: 0.95,
          autoAlpha: 0,
        },
        {
          xPercent: 0,
          opacity: 1,
          scale: 1,
          autoAlpha: 1,
          duration: 1.0,
          ease: 'power1.inOut',
        },
        0
      );

      // -----------------------------------------------------------------------
      // STAGE 2: 1.0 -> 2.0 (Scroll 50% to 100%) -> Project 02 to Project 03
      // Slide 2 exits left, Slide 3 enters from right
      // -----------------------------------------------------------------------
      tl.to(
        slide2Ref.current,
        {
          xPercent: -100,
          opacity: 0,
          scale: 0.95,
          autoAlpha: 0,
          duration: 1.0,
          ease: 'power1.inOut',
        },
        1.0
      );

      tl.fromTo(
        slide3Ref.current,
        {
          xPercent: 100,
          opacity: 0,
          scale: 0.95,
          autoAlpha: 0,
        },
        {
          xPercent: 0,
          opacity: 1,
          scale: 1,
          autoAlpha: 1,
          duration: 1.0,
          ease: 'power1.inOut',
        },
        1.0
      );

    }, containerRef);

    return () => ctx.revert();
  }, []);

  const [proj1, proj2, proj3] = mockProjects;

  return (
    <div id="work" ref={containerRef} className="cinematic-works-stage">
      
      {/* Top Scene Header HUD */}
      <div className="content-constrained" style={{ width: '100%', zIndex: 30 }}>
        <div className="scene-header" style={{ marginBottom: 0 }}>
          <span className="scene-index">03 / SELECTED WORKS</span>
          <span className="scene-category">ARCHIVAL PORTFOLIO</span>
        </div>
      </div>

      {/* Viewport Art-Print Stage Canvas with Strict Containment */}
      <div className="content-constrained works-viewport-canvas">
        
        {/* ===================================================================
            PROJECT 01
           =================================================================== */}
        {proj1 && (
          <div ref={slide1Ref} className="works-slide-isolated">
            <div className="works-cinematic-grid">
              
              {/* Left Column: Framed Artwork Canvas */}
              <div className="works-artwork-frame">
                <div className="works-image-wrapper">
                  <img
                    src={proj1.media?.hero || proj1.media?.src}
                    alt={proj1.title}
                    className="works-art-image"
                    loading="eager"
                  />
                  {proj1.metrics && proj1.metrics.length >= 2 && (
                    <div className="works-glass-plaque">
                      <span className="caption-text">{proj1.metrics[0].label}: <strong>{proj1.metrics[0].value}</strong></span>
                      <span className="caption-text">{proj1.metrics[1].label}: <strong>{proj1.metrics[1].value}</strong></span>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Editorial Typography Anchor */}
              <div className="works-typography-anchor">
                <div className="works-corner-watermark">01</div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="index-label">PROJECT 01 // {proj1.category || 'SYSTEMS ARCHITECTURE'}</span>
                  <div style={{ display: 'flex', gap: '0.5rem', zIndex: 10 }}>
                    <a href={proj1.links?.demo || proj1.liveUrl || '#'} className="works-icon-btn" title="Live Preview" target="_blank" rel="noopener noreferrer">
                      <ArrowUpRight size={15} />
                    </a>
                    <a href={proj1.links?.source || proj1.githubUrl || '#'} className="works-icon-btn" title="Source Code" target="_blank" rel="noopener noreferrer">
                      <Code2 size={15} />
                    </a>
                  </div>
                </div>

                <div>
                  <h3 className="works-cinematic-title">{proj1.title}</h3>
                  {proj1.subtitle && (
                    <p className="works-cinematic-subtitle">{proj1.subtitle}</p>
                  )}
                </div>

                <p className="works-body-summary">{proj1.summary}</p>
                
                <div className="works-tags-row">
                  {(proj1.tech || proj1.tags || []).map((tag) => (
                    <span key={tag} className="editorial-tag">{tag}</span>
                  ))}
                </div>

                <div className="works-metrics-strip">
                  {(proj1.metrics || []).map((m, i) => (
                    <div key={i} className="works-metric-node">
                      <span className="works-metric-num">{m.value}</span>
                      <span className="works-metric-name">{m.label}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ===================================================================
            PROJECT 02
           =================================================================== */}
        {proj2 && (
          <div ref={slide2Ref} className="works-slide-isolated" style={{ opacity: 0 }}>
            <div className="works-cinematic-grid">
              
              {/* Left Column: Framed Artwork Canvas */}
              <div className="works-artwork-frame">
                <div className="works-image-wrapper">
                  <img
                    src={proj2.media?.hero || proj2.media?.src}
                    alt={proj2.title}
                    className="works-art-image"
                    loading="lazy"
                  />
                  {proj2.metrics && proj2.metrics.length >= 2 && (
                    <div className="works-glass-plaque">
                      <span className="caption-text">{proj2.metrics[0].label}: <strong>{proj2.metrics[0].value}</strong></span>
                      <span className="caption-text">{proj2.metrics[1].label}: <strong>{proj2.metrics[1].value}</strong></span>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Editorial Typography Anchor */}
              <div className="works-typography-anchor">
                <div className="works-corner-watermark">02</div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="index-label">PROJECT 02 // {proj2.category || 'CREATIVE COMPUTATION'}</span>
                  <div style={{ display: 'flex', gap: '0.5rem', zIndex: 10 }}>
                    <a href={proj2.links?.demo || proj2.liveUrl || '#'} className="works-icon-btn" title="Live Preview" target="_blank" rel="noopener noreferrer">
                      <ArrowUpRight size={15} />
                    </a>
                    <a href={proj2.links?.source || proj2.githubUrl || '#'} className="works-icon-btn" title="Source Code" target="_blank" rel="noopener noreferrer">
                      <Code2 size={15} />
                    </a>
                  </div>
                </div>

                <div>
                  <h3 className="works-cinematic-title">{proj2.title}</h3>
                  {proj2.subtitle && (
                    <p className="works-cinematic-subtitle">{proj2.subtitle}</p>
                  )}
                </div>

                <p className="works-body-summary">{proj2.summary}</p>
                
                <div className="works-tags-row">
                  {(proj2.tech || proj2.tags || []).map((tag) => (
                    <span key={tag} className="editorial-tag">{tag}</span>
                  ))}
                </div>

                <div className="works-metrics-strip">
                  {(proj2.metrics || []).map((m, i) => (
                    <div key={i} className="works-metric-node">
                      <span className="works-metric-num">{m.value}</span>
                      <span className="works-metric-name">{m.label}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ===================================================================
            PROJECT 03
           =================================================================== */}
        {proj3 && (
          <div ref={slide3Ref} className="works-slide-isolated" style={{ opacity: 0 }}>
            <div className="works-cinematic-grid">
              
              {/* Left Column: Framed Artwork Canvas */}
              <div className="works-artwork-frame">
                <div className="works-image-wrapper">
                  <img
                    src={proj3.media?.hero || proj3.media?.src}
                    alt={proj3.title}
                    className="works-art-image"
                    loading="lazy"
                  />
                  {proj3.metrics && proj3.metrics.length >= 2 && (
                    <div className="works-glass-plaque">
                      <span className="caption-text">{proj3.metrics[0].label}: <strong>{proj3.metrics[0].value}</strong></span>
                      <span className="caption-text">{proj3.metrics[1].label}: <strong>{proj3.metrics[1].value}</strong></span>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Editorial Typography Anchor */}
              <div className="works-typography-anchor">
                <div className="works-corner-watermark">03</div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="index-label">PROJECT 03 // {proj3.category || 'DISTRIBUTED ARCHITECTURE'}</span>
                  <div style={{ display: 'flex', gap: '0.5rem', zIndex: 10 }}>
                    <a href={proj3.links?.demo || proj3.liveUrl || '#'} className="works-icon-btn" title="Live Preview" target="_blank" rel="noopener noreferrer">
                      <ArrowUpRight size={15} />
                    </a>
                    <a href={proj3.links?.source || proj3.githubUrl || '#'} className="works-icon-btn" title="Source Code" target="_blank" rel="noopener noreferrer">
                      <Code2 size={15} />
                    </a>
                  </div>
                </div>

                <div>
                  <h3 className="works-cinematic-title">{proj3.title}</h3>
                  {proj3.subtitle && (
                    <p className="works-cinematic-subtitle">{proj3.subtitle}</p>
                  )}
                </div>

                <p className="works-body-summary">{proj3.summary}</p>
                
                <div className="works-tags-row">
                  {(proj3.tech || proj3.tags || []).map((tag) => (
                    <span key={tag} className="editorial-tag">{tag}</span>
                  ))}
                </div>

                <div className="works-metrics-strip">
                  {(proj3.metrics || []).map((m, i) => (
                    <div key={i} className="works-metric-node">
                      <span className="works-metric-num">{m.value}</span>
                      <span className="works-metric-name">{m.label}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

      </div>

      {/* Bottom Track HUD */}
      <div className="content-constrained" style={{ width: '100%', zIndex: 30 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: '0.5rem' }}>
          <span className="caption-text">PROJECT 0{activeProjectIndex + 1} // 03</span>
          <span className="caption-text">CONTINUOUS SCRUB TRACK ↓</span>
        </div>
      </div>

    </div>
  );
};
