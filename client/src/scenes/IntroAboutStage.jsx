import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePortfolio } from '../context/PortfolioContext';
import { PhotoPlate } from '../components/materials/PhotoPlate';
import { GlassLens } from '../components/materials/GlassLens';

gsap.registerPlugin(ScrollTrigger);

export const IntroAboutStage = () => {
  const containerRef = useRef(null);
  const layoutRef = useRef(null);

  const headlineLine1Ref = useRef(null);
  const headlineLine2Ref = useRef(null);
  const headlineLine3Ref = useRef(null);
  const headlineLine4Ref = useRef(null);
  const introSubtextRef = useRef(null);
  const introPhotoRef = useRef(null);
  const introGlassBadgeRef = useRef(null);
  const introHudRef = useRef(null);

  const glassBladeRef = useRef(null);
  const aboutPaperRef = useRef(null);
  const aboutHeadingRef = useRef(null);
  const aboutTenetsRef = useRef(null);

  const { profile } = usePortfolio();
  const { hero, about } = profile;

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(containerRef);

    // Desktop (> 900px): Unified 25% Velocity Ratio Layered Scrub
    mm.add('(min-width: 901px)', () => {
      const stageEl = containerRef.current;
      if (!stageEl) return;

      // Set initial positions
      if (layoutRef.current) gsap.set(layoutRef.current, { y: 0 });
      gsap.set(glassBladeRef.current, { x: '100vw', opacity: 0 });
      gsap.set(aboutPaperRef.current, { x: '100vw', scale: 0.96, opacity: 0 });

      // UNIFIED VELOCITY RATIO MODEL (1000px scroll runway -> 25% net stage movement)
      const tl = gsap.timeline({
        scrollTrigger: {
          id: 'intro-about-trigger',
          trigger: stageEl,
          start: 'top top',
          end: '+=1400',
          pin: false,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (layoutRef.current) {
              layoutRef.current.style.pointerEvents = self.progress >= 0.95 ? 'none' : 'auto';
            }
          },
        },
      });

      // 1. Stage Anchored Transform (keeps stage steady in viewport during layered transition)
      if (layoutRef.current) {
        tl.to(layoutRef.current, { y: 1400, ease: 'none', duration: 1.0 }, 0);
      }

      // 2. Layer 1: Intro Scene Dismissal (Glide left + fade)
      tl.to(headlineLine1Ref.current, { x: '-60vw', opacity: 0, ease: 'power1.inOut', duration: 0.35 }, 0.02)
        .to(headlineLine2Ref.current, { x: '-70vw', opacity: 0, ease: 'power1.inOut', duration: 0.35 }, 0.04)
        .to(headlineLine3Ref.current, { x: '-65vw', opacity: 0, ease: 'power1.inOut', duration: 0.35 }, 0.06)
        .to(headlineLine4Ref.current, { x: '-60vw', opacity: 0, ease: 'power1.inOut', duration: 0.35 }, 0.08)
        .to(introSubtextRef.current, { x: '-50vw', opacity: 0, ease: 'power1.inOut', duration: 0.35 }, 0.05)
        .to(introPhotoRef.current, { x: '-20vw', scale: 0.92, opacity: 0, ease: 'power1.inOut', duration: 0.4 }, 0.05)
        .to(introGlassBadgeRef.current, { x: '-25vw', opacity: 0, ease: 'power1.inOut', duration: 0.35 }, 0.05)
        .to(introHudRef.current, { opacity: 0, ease: 'power1.inOut', duration: 0.25 }, 0.04);

      // 3. Layer 2: Optical Frosted Glass Blade Sweep
      tl.fromTo(
        glassBladeRef.current,
        { x: '100vw', opacity: 0 },
        { x: '-100vw', opacity: 0.8, ease: 'power1.inOut', duration: 0.5 },
        0.12
      );

      // 4. Layer 3: Warm Bone Archival Paper Sheet Entry (Slides smoothly over Layer 1)
      tl.fromTo(
        aboutPaperRef.current,
        { x: '100vw', scale: 0.96, opacity: 0, pointerEvents: 'none' },
        { x: '0vw', scale: 1, opacity: 1, pointerEvents: 'auto', ease: 'power2.out', duration: 0.3 },
        0.15
      );

      // 5. About Internal Content Arrival
      tl.fromTo(aboutHeadingRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, ease: 'power1.out', duration: 0.2 }, 0.26)
        .fromTo(aboutTenetsRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, ease: 'power1.out', duration: 0.2 }, 0.3);

      // 6. Layer 3 Exit: Smooth upward dissolve before Section 03
      tl.to(aboutPaperRef.current, {
        y: -120,
        opacity: 0,
        pointerEvents: 'none',
        ease: 'power1.in',
        duration: 0.22
      }, 0.78);
    });

    // Mobile / Tablet (<= 900px): Clean mobile unpinned layered scrub
    mm.add('(max-width: 900px)', () => {
      const stageEl = containerRef.current;
      if (!stageEl) return;

      if (layoutRef.current) gsap.set(layoutRef.current, { y: 0 });
      gsap.set(aboutPaperRef.current, { x: '100vw', opacity: 0, pointerEvents: 'none' });

      const tl = gsap.timeline({
        scrollTrigger: {
          id: 'intro-about-trigger-mobile',
          trigger: stageEl,
          start: 'top top',
          end: '+=1000',
          pin: false,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (layoutRef.current) {
              layoutRef.current.style.pointerEvents = self.progress >= 0.95 ? 'none' : 'auto';
            }
          },
        },
      });

      if (layoutRef.current) {
        tl.to(layoutRef.current, { y: 1000, ease: 'none', duration: 1.0 }, 0);
      }

      tl.to([headlineLine1Ref.current, headlineLine2Ref.current, headlineLine3Ref.current, headlineLine4Ref.current], { x: '-50vw', opacity: 0, ease: 'power1.inOut', stagger: 0.02, duration: 0.35 }, 0.02)
        .to(introSubtextRef.current, { opacity: 0, ease: 'power1.inOut', duration: 0.3 }, 0.05)
        .to(introPhotoRef.current, { opacity: 0, scale: 0.92, ease: 'power1.inOut', duration: 0.35 }, 0.05)
        .to(introGlassBadgeRef.current, { opacity: 0, ease: 'power1.inOut', duration: 0.3 }, 0.05)
        .to(introHudRef.current, { opacity: 0, ease: 'power1.inOut', duration: 0.25 }, 0.04)
        .fromTo(aboutPaperRef.current, { x: '100vw', opacity: 0, pointerEvents: 'none' }, { x: '0vw', opacity: 1, pointerEvents: 'auto', ease: 'power1.out', duration: 0.45 }, 0.2)
        .fromTo(aboutHeadingRef.current, { opacity: 0, y: 15 }, { opacity: 1, y: 0, ease: 'power1.out', duration: 0.3 }, 0.35)
        .fromTo(aboutTenetsRef.current, { opacity: 0, y: 15 }, { opacity: 1, y: 0, ease: 'power1.out', duration: 0.3 }, 0.4)
        .to(aboutPaperRef.current, { y: -80, opacity: 0, pointerEvents: 'none', ease: 'power1.in', duration: 0.2 }, 0.78);
    });

    return () => mm.revert();
  }, []);

  return (
    <div id="intro" ref={containerRef} className="intro-about-stage">
      {/* Anchor Target for Scene 02 Navigation */}
      <div id="about" style={{ position: 'absolute', top: '700px', pointerEvents: 'none' }} />

      {/* The Visual Stage (Moves at 25% Velocity Ratio) */}
      <div ref={layoutRef} className="intro-about-visual-composition">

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
          <div ref={introHudRef} className="stage-bottom-hud content-constrained">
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

            {/* Bottom Status Rule (Consistent Footer) */}
            <div className="stage-bottom-hud" style={{ borderColor: 'rgba(0,0,0,0.12)', marginTop: '2rem' }}>
              <span className="caption-text" style={{ color: '#55555d' }}>{profile?.sections?.about?.footer || '02 // MONOGRAPH PERSPECTIVE'}</span>
              <span className="caption-text" style={{ color: '#55555d' }}>{profile?.sections?.about?.hint || 'SCROLL TO UNFURL SCENE 03 ↓'}</span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

