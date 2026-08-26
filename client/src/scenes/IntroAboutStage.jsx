import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePortfolio } from '../context/PortfolioContext';
import { PhotoPlate } from '../components/materials/PhotoPlate';
import { GlassLens } from '../components/materials/GlassLens';

gsap.registerPlugin(ScrollTrigger);

export const IntroAboutStage = () => {
  const containerRef = useRef(null);
  const headlineLine1Ref = useRef(null);
  const headlineLine2Ref = useRef(null);
  const headlineLine3Ref = useRef(null);
  const headlineLine4Ref = useRef(null);
  const introSubtextRef = useRef(null);
  const introPhotoRef = useRef(null);
  const introGlassBadgeRef = useRef(null);
  const glassBladeRef = useRef(null);
  const aboutPaperRef = useRef(null);
  const aboutHeadingRef = useRef(null);
  const aboutTenetsRef = useRef(null);

  const { profile } = usePortfolio();
  const { hero, about } = profile;

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(containerRef);

    // Desktop (> 900px): Full desktop cinematic pinned transformation
    mm.add('(min-width: 901px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          id: 'intro-about-trigger',
          trigger: containerRef.current,
          start: 'top top',
          end: '+=1900',
          pin: true,
          scrub: 1.0,
          // snap removed: ST snap was forcing scroll to 0 or 1900 from any mid-pin position.
          // Evidence: stop@200→final:0, stop@500→final:1900, stop@950→final:0 with snap ON.
          //           stop@200→final:200, stop@500→final:500, stop@950→final:950 with snap OFF.
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.to(headlineLine1Ref.current, { x: '-70vw', opacity: 0, ease: 'power1.inOut' }, 0.05)
        .to(headlineLine2Ref.current, { x: '-85vw', opacity: 0, ease: 'power1.inOut' }, 0.07)
        .to(headlineLine3Ref.current, { x: '-80vw', opacity: 0, ease: 'power1.inOut' }, 0.09)
        .to(headlineLine4Ref.current, { x: '-75vw', opacity: 0, ease: 'power1.inOut' }, 0.11)
        .to(introSubtextRef.current, { x: '-60vw', opacity: 0, ease: 'power1.inOut' }, 0.08)
        .to(introPhotoRef.current, { x: '-20vw', scale: 0.92, opacity: 0, ease: 'power1.inOut' }, 0.12)
        .to(introGlassBadgeRef.current, { x: '-30vw', opacity: 0, ease: 'power1.inOut' }, 0.10)
        .fromTo(glassBladeRef.current, { x: '100vw', opacity: 0 }, { x: '-100vw', opacity: 0.8, ease: 'power1.inOut' }, 0.20)
        .fromTo(aboutPaperRef.current, { x: '100vw', scale: 0.96, opacity: 0 }, { x: '0vw', scale: 1, opacity: 1, ease: 'power1.out' }, 0.28)
        .fromTo(aboutHeadingRef.current, { opacity: 0, y: 25 }, { opacity: 1, y: 0, ease: 'power1.out' }, 0.48)
        .fromTo(aboutTenetsRef.current, { opacity: 0, y: 25 }, { opacity: 1, y: 0, ease: 'power1.out' }, 0.55);
    });

    // Tablet & Mobile (<= 900px): Synchronized with side-menu trigger, free un-snapped scrub
    mm.add('(max-width: 900px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          id: 'intro-about-trigger',
          trigger: containerRef.current,
          start: 'top top',
          end: '+=1200',
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.to(headlineLine1Ref.current, { x: '-80vw', opacity: 0, ease: 'power1.inOut' }, 0.05)
        .to(headlineLine2Ref.current, { x: '-80vw', opacity: 0, ease: 'power1.inOut' }, 0.07)
        .to(headlineLine3Ref.current, { x: '-80vw', opacity: 0, ease: 'power1.inOut' }, 0.09)
        .to(headlineLine4Ref.current, { x: '-80vw', opacity: 0, ease: 'power1.inOut' }, 0.11)
        .to(introSubtextRef.current, { x: '-80vw', opacity: 0, ease: 'power1.inOut' }, 0.08)
        .to(introPhotoRef.current, { y: '-15vh', scale: 0.9, opacity: 0, ease: 'power1.inOut' }, 0.10)
        .to(introGlassBadgeRef.current, { opacity: 0, ease: 'power1.inOut' }, 0.08)
        .fromTo(glassBladeRef.current, { x: '100vw', opacity: 0 }, { x: '-100vw', opacity: 0.5, ease: 'power1.inOut' }, 0.18)
        .fromTo(aboutPaperRef.current, { x: '100vw', opacity: 0 }, { x: '0vw', opacity: 1, ease: 'power1.out' }, 0.25)
        .fromTo(aboutHeadingRef.current, { opacity: 0, y: 15 }, { opacity: 1, y: 0, ease: 'power1.out' }, 0.45)
        .fromTo(aboutTenetsRef.current, { opacity: 0, y: 15 }, { opacity: 1, y: 0, ease: 'power1.out' }, 0.52);
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={containerRef} id="intro" className="pinned-stage-viewport">
      <div id="about" style={{ position: 'absolute', top: '50%', pointerEvents: 'none' }} />
      
      {/* =========================================================================
          LAYER 1: INTRO VIEWPORT COMPOSITION
         ========================================================================= */}
      <div className="stage-layer intro-stage-layer">
        <div className="content-constrained intro-grid-viewport">
          
          {/* Left Typography Block */}
          <div className="intro-typography-block">
            <span className="intro-tagline">{hero.tagline}</span>
            
            <h1 className="hero-title-stage">
              <span ref={headlineLine1Ref} className="hero-title-line">
                {hero.statementTop}
              </span>
              <span ref={headlineLine2Ref} className="hero-title-line" style={{ color: 'var(--color-text-secondary)' }}>
                {hero.statementMid}
              </span>
              <span ref={headlineLine3Ref} className="hero-title-line" style={{ color: 'var(--color-text-secondary)' }}>
                {hero.statementAlt}
              </span>
              <span ref={headlineLine4Ref} className="hero-title-line">
                {hero.statementBot}
              </span>
            </h1>

            <div ref={introSubtextRef} className="intro-subtext-container">
              <p className="body-large" style={{ maxWidth: '520px' }}>
                {hero.subtext}
              </p>
              {profile.availability && (
                <div className="intro-status-strip" style={{ marginTop: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <span className="availability-live-dot" style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#22c55e', display: 'inline-block', flexShrink: 0 }} />
                  <span className="caption-text" style={{ letterSpacing: '0.04em' }}>{profile.availability}</span>
                </div>
              )}
            </div>
          </div>

          {/* Right Photo Plate + Glass Badge */}
          <div className="intro-visual-anchor">
            <div ref={introPhotoRef} className="intro-photo-container">
              <PhotoPlate 
                src={hero.portrait.url} 
                alt={hero.portrait.alt}
                caption={hero.portrait.caption}
                className="intro-viewport-plate"
              />
            </div>

            <div ref={introGlassBadgeRef} className="intro-glass-lens-badge">
              <GlassLens className="intro-glass-badge-inner">
                <span className="index-label">{profile?.sections?.intro?.index || '01'} / {profile?.sections?.intro?.header || 'ARCHIVE'}</span>
                <p className="body-regular" style={{ marginTop: '0.35rem', fontSize: '0.85rem' }}>
                  {profile?.title || 'NIT Raipur Undergraduate'}
                </p>
              </GlassLens>
            </div>
          </div>

        </div>

        {/* Bottom Status Rule */}
        <div className="stage-bottom-hud content-constrained">
          <span className="caption-text">{profile?.sections?.intro?.footer || '01 // MONOGRAPH ENTRANCE'}</span>
          <span className="caption-text">{profile?.sections?.intro?.hint || 'SCROLL TO UNFURL SCENE 02 ↓'}</span>
        </div>
      </div>

      {/* =========================================================================
          LAYER 2: TRANSLUCENT FROSTED GLASS SWEEP BLADE
         ========================================================================= */}
      <div ref={glassBladeRef} className="glass-sweep-blade" />

      {/* =========================================================================
          LAYER 3: WARM BONE ARCHIVAL PAPER SHEET (ABOUT SCENE)
         ========================================================================= */}
      <div ref={aboutPaperRef} className="about-paper-layer paper-sheet-bone">
        <div className="about-paper-content">
          
          {/* Header within Paper */}
          <div className="scene-header" style={{ borderColor: 'rgba(0,0,0,0.12)', marginBottom: '1.5rem' }}>
            <span className="index-label" style={{ color: '#55555d' }}>
              {profile?.sections?.about?.index || about.index || '02'} / {profile?.sections?.about?.header || 'PERSPECTIVE'}
            </span>
            <span className="caption-text" style={{ color: '#55555d' }}>
              {profile?.sections?.about?.category || 'PHILOSOPHY & CRAFT'}
            </span>
          </div>

          <div className="about-stage-grid">
            
            {/* Left Column of About Paper */}
            <div ref={aboutHeadingRef} className="about-manifesto-column">
              <h2 className="section-hero-title" style={{ color: '#111113' }}>
                {about.heading}
              </h2>
              
              <p className="editorial-lead" style={{ color: '#2a2a30', marginTop: '1rem' }}>
                "{about.lead}"
              </p>

              <p className="body-large" style={{ color: '#33333a', marginTop: '1rem' }}>
                {about.paragraphs[0]}
              </p>
            </div>

            {/* Right Column of About Paper: Core Tenets */}
            <div ref={aboutTenetsRef} className="about-tenets-column">
              <span className="index-label" style={{ color: '#55555d' }}>{about.tenetsHeader || 'CORE PRINCIPLES'}</span>

              <div className="tenets-stack">
                {about.tenets.map((tenet) => (
                  <div key={tenet.number} className="tenet-card-bone">
                    <div className="tenet-header">
                      <span className="tenet-num" style={{ color: '#777780' }}>{tenet.number}</span>
                      <span className="tenet-title" style={{ color: '#111113' }}>{tenet.title}</span>
                    </div>
                    <p className="body-regular" style={{ color: '#383840', fontSize: '0.88rem' }}>
                      {tenet.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
};
