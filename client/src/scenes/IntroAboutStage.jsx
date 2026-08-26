import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePortfolio } from '../context/PortfolioContext';
import { PhotoPlate } from '../components/materials/PhotoPlate';
import { GlassLens } from '../components/materials/GlassLens';

gsap.registerPlugin(ScrollTrigger);

export const IntroAboutStage = () => {
  const introRef = useRef(null);
  const aboutRef = useRef(null);
  
  const headlineLine1Ref = useRef(null);
  const headlineLine2Ref = useRef(null);
  const headlineLine3Ref = useRef(null);
  const headlineLine4Ref = useRef(null);
  const introSubtextRef = useRef(null);
  const introPhotoRef = useRef(null);
  const introGlassBadgeRef = useRef(null);
  
  const aboutPaperRef = useRef(null);
  const aboutHeadingRef = useRef(null);
  const aboutTenetsRef = useRef(null);

  const { profile } = usePortfolio();
  const { hero, about } = profile;

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    // Intro Section: Unpinned scrub — elements move left and fade as user scrolls past #intro
    mm.add('(min-width: 901px)', () => {
      const tlIntro = gsap.timeline({
        scrollTrigger: {
          id: 'intro-trigger',
          trigger: introRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      tlIntro
        .to(headlineLine1Ref.current, { x: '-60vw', opacity: 0, ease: 'power1.inOut' }, 0)
        .to(headlineLine2Ref.current, { x: '-70vw', opacity: 0, ease: 'power1.inOut' }, 0.02)
        .to(headlineLine3Ref.current, { x: '-65vw', opacity: 0, ease: 'power1.inOut' }, 0.04)
        .to(headlineLine4Ref.current, { x: '-60vw', opacity: 0, ease: 'power1.inOut' }, 0.06)
        .to(introSubtextRef.current, { x: '-50vw', opacity: 0, ease: 'power1.inOut' }, 0.03)
        .to(introPhotoRef.current, { x: '-20vw', scale: 0.94, opacity: 0, ease: 'power1.inOut' }, 0.05)
        .to(introGlassBadgeRef.current, { x: '-25vw', opacity: 0, ease: 'power1.inOut' }, 0.04);

      // About Section: Unpinned scrub — paper sheet & content slide in gently as user enters #about
      const tlAbout = gsap.timeline({
        scrollTrigger: {
          id: 'about-trigger',
          trigger: aboutRef.current,
          start: 'top 85%',
          end: 'top 30%',
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      tlAbout
        .fromTo(aboutPaperRef.current, { y: 60, opacity: 0.2 }, { y: 0, opacity: 1, ease: 'power1.out' }, 0)
        .fromTo(aboutHeadingRef.current, { opacity: 0, y: 25 }, { opacity: 1, y: 0, ease: 'power1.out' }, 0.15)
        .fromTo(aboutTenetsRef.current, { opacity: 0, y: 25 }, { opacity: 1, y: 0, ease: 'power1.out' }, 0.25);
    });

    // Mobile (<= 900px): Clean mobile unpinned transitions
    mm.add('(max-width: 900px)', () => {
      const tlIntro = gsap.timeline({
        scrollTrigger: {
          id: 'intro-trigger-mobile',
          trigger: introRef.current,
          start: 'top top',
          end: 'bottom 40%',
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      tlIntro
        .to([headlineLine1Ref.current, headlineLine2Ref.current, headlineLine3Ref.current, headlineLine4Ref.current], { x: '-40vw', opacity: 0, ease: 'power1.inOut', stagger: 0.02 }, 0)
        .to(introSubtextRef.current, { opacity: 0, ease: 'power1.inOut' }, 0.05)
        .to(introPhotoRef.current, { opacity: 0, scale: 0.95, ease: 'power1.inOut' }, 0.05);

      const tlAbout = gsap.timeline({
        scrollTrigger: {
          id: 'about-trigger-mobile',
          trigger: aboutRef.current,
          start: 'top 90%',
          end: 'top 40%',
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      tlAbout
        .fromTo(aboutPaperRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, ease: 'power1.out' }, 0)
        .fromTo(aboutHeadingRef.current, { opacity: 0, y: 15 }, { opacity: 1, y: 0, ease: 'power1.out' }, 0.15)
        .fromTo(aboutTenetsRef.current, { opacity: 0, y: 15 }, { opacity: 1, y: 0, ease: 'power1.out' }, 0.20);
    });

    return () => mm.revert();
  }, []);

  return (
    <>
      {/* =========================================================================
          SECTION 1: INTRO HERO VIEWPORT
         ========================================================================= */}
      <section ref={introRef} id="intro" className="intro-stage-section">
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
      </section>

      {/* =========================================================================
          SECTION 2: WARM BONE ARCHIVAL PAPER SHEET (ABOUT SCENE)
         ========================================================================= */}
      <section ref={aboutRef} id="about" className="about-stage-section">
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
      </section>
    </>
  );
};

