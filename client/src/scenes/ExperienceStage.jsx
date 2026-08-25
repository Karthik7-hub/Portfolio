import React, { useRef, useLayoutEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePortfolio } from '../context/PortfolioContext';
import { PaperSheet } from '../components/materials/PaperSheet';
import { ChronologyWheel } from '../components/materials/ChronologyWheel';

gsap.registerPlugin(ScrollTrigger);

export const ExperienceStage = () => {
  const { experience } = usePortfolio();
  const containerRef = useRef(null);
  const wheelRef = useRef(null);
  const m1Ref = useRef(null);
  const m2Ref = useRef(null);
  const m3Ref = useRef(null);

  const [role3 = {}, role2 = {}, role1 = {}] = experience?.roles || [];

  const getCleanYear = (roleObj, fallback) => {
    if (!roleObj) return fallback;
    if (roleObj.year) return roleObj.year;
    if (roleObj.period) {
      const match = roleObj.period.match(/\b(20\d{2})\b/);
      if (match) return match[1];
    }
    return fallback;
  };

  const year1 = getCleanYear(role1, '2023');
  const year2 = getCleanYear(role2, '2024');
  const year3 = getCleanYear(role3, '2026');

  const [activeYear, setActiveYear] = useState(year1);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Set explicit initial visibility
      gsap.set(m1Ref.current, { opacity: 1, y: 0, autoAlpha: 1 });
      gsap.set(m2Ref.current, { opacity: 0, y: 30, autoAlpha: 0 });
      gsap.set(m3Ref.current, { opacity: 0, y: 30, autoAlpha: 0 });
      gsap.set(wheelRef.current, { rotation: 0 });

      // Master fluid pinned GSAP timeline with auto-positioner snap
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=1900',
          pin: true,
          scrub: 0.9, // Buttery smooth momentum damping
          snap: {
            snapTo: [0, 0.5, 1], // Smoothly auto-positions to 2023 (0), 2024 (0.5), or 2026 (1.0)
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
              setActiveYear(year1);
            } else if (p < 0.67) {
              setActiveYear(year2);
            } else {
              setActiveYear(year3);
            }
          },
        },
      });

      // -----------------------------------------------------------------------
      // STAGE 1: 0.0 -> 1.0 (Scroll 0% to 50%) -> Year 1 (2023) to Year 2 (2024)
      // -----------------------------------------------------------------------
      
      // Wheel rotates from 0deg to 120deg smoothly
      tl.to(
        wheelRef.current,
        {
          rotation: 120,
          duration: 1.0,
          ease: 'none',
        },
        0
      );

      // Card 1 fades out cleanly before Card 2 settles
      tl.to(
        m1Ref.current,
        {
          opacity: 0,
          y: -25,
          scale: 0.96,
          autoAlpha: 0,
          duration: 0.45,
          ease: 'power2.inOut',
        },
        0.05
      );

      // Card 2 enters smoothly and reaches 100% focus at 50% scroll
      tl.fromTo(
        m2Ref.current,
        { opacity: 0, y: 30, scale: 0.96, autoAlpha: 0 },
        { opacity: 1, y: 0, scale: 1, autoAlpha: 1, duration: 0.45, ease: 'power2.out' },
        0.45
      );

      // -----------------------------------------------------------------------
      // STAGE 2: 1.0 -> 2.0 (Scroll 50% to 100%) -> Year 2 (2024) to Year 3 (2026)
      // -----------------------------------------------------------------------

      // Wheel rotates from 120deg to 240deg across second half
      tl.to(
        wheelRef.current,
        {
          rotation: 240,
          duration: 1.0,
          ease: 'none',
        },
        1.0
      );

      // Card 2 fades out cleanly
      tl.to(
        m2Ref.current,
        {
          opacity: 0,
          y: -25,
          scale: 0.96,
          autoAlpha: 0,
          duration: 0.45,
          ease: 'power2.inOut',
        },
        1.05
      );

      // Card 3 enters smoothly and reaches 100% focus
      tl.fromTo(
        m3Ref.current,
        { opacity: 0, y: 30, scale: 0.96, autoAlpha: 0 },
        { opacity: 1, y: 0, scale: 1, autoAlpha: 1, duration: 0.45, ease: 'power2.out' },
        1.45
      );

    }, containerRef);

    return () => ctx.revert();
  }, [year1, year2, year3]);

  return (
    <div id="experience" ref={containerRef} className="experience-wheel-stage">
      
      {/* Top Scene Header HUD */}
      <div className="content-constrained" style={{ width: '100%', zIndex: 30 }}>
        <div className="scene-header" style={{ marginBottom: 0 }}>
          <span className="scene-index">{experience?.index || "04"} / CAREER CHRONOLOGY</span>
          <span className="scene-category">
            CHRONOLOGY DIAL // {activeYear} ACTIVE
          </span>
        </div>
      </div>

      {/* Main Viewport Grid: Left = Wheel, Center = Marker, Right = Cards */}
      <div className="content-constrained experience-wheel-layout">
        
        {/* Left Column: Signature Cropped Chronology Paper Wheel */}
        <div className="experience-wheel-wrapper">
          <ChronologyWheel ref={wheelRef} roles={[role1, role2, role3]} />
        </div>

        {/* Center: Fixed Reading Marker Horizon */}
        <div className="experience-marker-horizon">
          <div className="marker-lens-bead">
            <span className="marker-dot" />
          </div>
          <div className="marker-line" />
        </div>

        {/* Right Column: Active Milestone Reader (Warm Bone Paper Cards) */}
        <div className="experience-milestone-reader">
          
          {/* Milestone 1 (2023) */}
          <div ref={m1Ref} className="milestone-content-layer">
            <div className="milestone-year-badge">{year1}</div>
            <PaperSheet variant="bone" className="milestone-card-inner">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span className="index-label" style={{ color: '#55555d' }}>ACADEMIC & CORE INITIATIVE</span>
                <span className="caption-text" style={{ color: '#55555d' }}>{role1.location || 'Raipur, Chhattisgarh'}</span>
              </div>

              <div>
                <h3 className="project-title" style={{ fontSize: '1.55rem', color: '#111113' }}>
                  {role1.role || 'B.Tech in Computer Science and Engineering'}
                </h3>
                <p className="caption-text" style={{ color: '#55555d', marginTop: '0.2rem' }}>
                  {role1.company || 'National Institute of Technology Raipur'}
                </p>
              </div>

              <p className="body-regular" style={{ color: '#2a2a30' }}>
                {role1.description}
              </p>

              <div className="milestone-highlights">
                {(role1.highlights || []).map((h, i) => (
                  <div key={i} className="highlight-bullet">
                    <span className="bullet-dot" style={{ backgroundColor: '#111113' }} />
                    <p className="body-regular" style={{ fontSize: '0.84rem', color: '#333338' }}>
                      {h}
                    </p>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.25rem' }}>
                {(role1.tech || []).map((t) => (
                  <span key={t} className="editorial-tag" style={{ background: 'rgba(0,0,0,0.06)', color: '#111113', borderColor: 'rgba(0,0,0,0.12)' }}>
                    {t}
                  </span>
                ))}
              </div>
            </PaperSheet>
          </div>

          {/* Milestone 2 (2024 / 2025) */}
          <div ref={m2Ref} className="milestone-content-layer" style={{ opacity: 0 }}>
            <div className="milestone-year-badge">{year2}</div>
            <PaperSheet variant="bone" className="milestone-card-inner">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span className="index-label" style={{ color: '#55555d' }}>ALGORITHMIC PROBLEM SOLVING</span>
                <span className="caption-text" style={{ color: '#55555d' }}>{role2.location || 'Online Contests'}</span>
              </div>

              <div>
                <h3 className="project-title" style={{ fontSize: '1.55rem', color: '#111113' }}>
                  {role2.role || 'Competitive Problem Solving'}
                </h3>
                <p className="caption-text" style={{ color: '#55555d', marginTop: '0.2rem' }}>
                  {role2.company || 'LeetCode · CodeChef · Codeforces'}
                </p>
              </div>

              <p className="body-regular" style={{ color: '#2a2a30' }}>
                {role2.description}
              </p>

              <div className="milestone-highlights">
                {(role2.highlights || []).map((h, i) => (
                  <div key={i} className="highlight-bullet">
                    <span className="bullet-dot" style={{ backgroundColor: '#111113' }} />
                    <p className="body-regular" style={{ fontSize: '0.84rem', color: '#333338' }}>
                      {h}
                    </p>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.25rem' }}>
                {(role2.tech || []).map((t) => (
                  <span key={t} className="editorial-tag" style={{ background: 'rgba(0,0,0,0.06)', color: '#111113', borderColor: 'rgba(0,0,0,0.12)' }}>
                    {t}
                  </span>
                ))}
              </div>
            </PaperSheet>
          </div>

          {/* Milestone 3 (2026) */}
          <div ref={m3Ref} className="milestone-content-layer" style={{ opacity: 0 }}>
            <div className="milestone-year-badge">{year3}</div>
            <PaperSheet variant="bone" className="milestone-card-inner">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span className="index-label" style={{ color: '#55555d' }}>LEADERSHIP & OPERATIONS</span>
                <span className="caption-text" style={{ color: '#55555d' }}>{role3.location || 'Raipur, Chhattisgarh'}</span>
              </div>

              <div>
                <h3 className="project-title" style={{ fontSize: '1.55rem', color: '#111113' }}>
                  {role3.role || 'Core Coordinator — Eclectika'}
                </h3>
                <p className="caption-text" style={{ color: '#55555d', marginTop: '0.2rem' }}>
                  {role3.company || 'Sanskriti Club, NIT Raipur'}
                </p>
              </div>

              <p className="body-regular" style={{ color: '#2a2a30' }}>
                {role3.description}
              </p>

              <div className="milestone-highlights">
                {(role3.highlights || []).map((h, i) => (
                  <div key={i} className="highlight-bullet">
                    <span className="bullet-dot" style={{ backgroundColor: '#111113' }} />
                    <p className="body-regular" style={{ fontSize: '0.84rem', color: '#333338' }}>
                      {h}
                    </p>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.25rem' }}>
                {(role3.tech || []).map((t) => (
                  <span key={t} className="editorial-tag" style={{ background: 'rgba(0,0,0,0.06)', color: '#111113', borderColor: 'rgba(0,0,0,0.12)' }}>
                    {t}
                  </span>
                ))}
              </div>
            </PaperSheet>
          </div>

        </div>

      </div>

      {/* Bottom Track HUD */}
      <div className="content-constrained" style={{ width: '100%', zIndex: 30 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: '0.5rem' }}>
          <span className="caption-text">ROTARY CHRONOLOGY DIAL</span>
          <span className="caption-text">CONTINUOUS SCRUB TRACK ↓</span>
        </div>
      </div>

    </div>
  );
};
