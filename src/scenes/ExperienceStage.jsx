import React, { useRef, useLayoutEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { mockExperience } from '../data/experience';
import { PaperSheet } from '../components/materials/PaperSheet';
import { ChronologyWheel } from '../components/materials/ChronologyWheel';

gsap.registerPlugin(ScrollTrigger);

export const ExperienceStage = () => {
  const containerRef = useRef(null);
  const wheelRef = useRef(null);
  const m2024Ref = useRef(null);
  const m2025Ref = useRef(null);
  const m2026Ref = useRef(null);

  const [activeYear, setActiveYear] = useState('2024');

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Set explicit initial visibility
      gsap.set(m2024Ref.current, { opacity: 1, y: 0, autoAlpha: 1 });
      gsap.set(m2025Ref.current, { opacity: 0, y: 30, autoAlpha: 0 });
      gsap.set(m2026Ref.current, { opacity: 0, y: 30, autoAlpha: 0 });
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
            snapTo: [0, 0.5, 1], // Smoothly auto-positions to 2024 (0), 2025 (0.5), or 2026 (1.0)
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
              setActiveYear('2024');
            } else if (p < 0.67) {
              setActiveYear('2025');
            } else {
              setActiveYear('2026');
            }
          },
        },
      });

      // -----------------------------------------------------------------------
      // STAGE 1: 0.0 -> 1.0 (Scroll 0% to 50%) -> 2024 to 2025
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

      // Card 2024 fades out cleanly before 2025 settles
      tl.to(
        m2024Ref.current,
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

      // Card 2025 enters smoothly and reaches 100% focus at 50% scroll
      tl.fromTo(
        m2025Ref.current,
        { opacity: 0, y: 30, scale: 0.96, autoAlpha: 0 },
        { opacity: 1, y: 0, scale: 1, autoAlpha: 1, duration: 0.45, ease: 'power2.out' },
        0.45
      );

      // -----------------------------------------------------------------------
      // STAGE 2: 1.0 -> 2.0 (Scroll 50% to 100%) -> 2025 to 2026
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

      // Card 2025 fades out cleanly
      tl.to(
        m2025Ref.current,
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

      // Card 2026 enters smoothly and reaches 100% focus
      tl.fromTo(
        m2026Ref.current,
        { opacity: 0, y: 30, scale: 0.96, autoAlpha: 0 },
        { opacity: 1, y: 0, scale: 1, autoAlpha: 1, duration: 0.45, ease: 'power2.out' },
        1.45
      );

    }, containerRef);

    return () => ctx.revert();
  }, []);

  const [role2026, role2025, role2024] = mockExperience.roles;

  return (
    <div id="experience" ref={containerRef} className="experience-wheel-stage">
      
      {/* Top Scene Header HUD */}
      <div className="content-constrained" style={{ width: '100%', zIndex: 30 }}>
        <div className="scene-header" style={{ marginBottom: 0 }}>
          <span className="scene-index">{mockExperience.index} / CAREER CHRONOLOGY</span>
          <span className="scene-category">
            CHRONOLOGY DIAL // {activeYear} ACTIVE
          </span>
        </div>
      </div>

      {/* Main Viewport Grid: Left = Wheel, Center = Marker, Right = Cards */}
      <div className="content-constrained experience-wheel-layout">
        
        {/* Left Column: Signature Cropped Chronology Paper Wheel */}
        <div className="experience-wheel-wrapper">
          <ChronologyWheel ref={wheelRef} />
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
          
          {/* Milestone 2024 */}
          <div ref={m2024Ref} className="milestone-content-layer">
            <div className="milestone-year-badge">2024</div>
            <PaperSheet variant="bone" className="milestone-card-inner">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span className="index-label" style={{ color: '#55555d' }}>CORE SYSTEM INITIATIVE</span>
                <span className="caption-text" style={{ color: '#55555d' }}>{role2024.location}</span>
              </div>

              <div>
                <h3 className="project-title" style={{ fontSize: '1.55rem', color: '#111113' }}>
                  {role2024.role}
                </h3>
                <p className="caption-text" style={{ color: '#55555d', marginTop: '0.2rem' }}>
                  {role2024.company}
                </p>
              </div>

              <p className="body-regular" style={{ color: '#2a2a30' }}>
                {role2024.description}
              </p>

              <div className="milestone-highlights">
                {role2024.highlights.map((h, i) => (
                  <div key={i} className="highlight-bullet">
                    <span className="bullet-dot" style={{ backgroundColor: '#111113' }} />
                    <p className="body-regular" style={{ fontSize: '0.84rem', color: '#333338' }}>
                      {h}
                    </p>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.25rem' }}>
                {role2024.tech.map((t) => (
                  <span key={t} className="editorial-tag" style={{ background: 'rgba(0,0,0,0.06)', color: '#111113', borderColor: 'rgba(0,0,0,0.12)' }}>
                    {t}
                  </span>
                ))}
              </div>
            </PaperSheet>
          </div>

          {/* Milestone 2025 */}
          <div ref={m2025Ref} className="milestone-content-layer" style={{ opacity: 0 }}>
            <div className="milestone-year-badge">2025</div>
            <PaperSheet variant="bone" className="milestone-card-inner">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span className="index-label" style={{ color: '#55555d' }}>RESEARCH FELLOWSHIP</span>
                <span className="caption-text" style={{ color: '#55555d' }}>{role2025.location}</span>
              </div>

              <div>
                <h3 className="project-title" style={{ fontSize: '1.55rem', color: '#111113' }}>
                  {role2025.role}
                </h3>
                <p className="caption-text" style={{ color: '#55555d', marginTop: '0.2rem' }}>
                  {role2025.company}
                </p>
              </div>

              <p className="body-regular" style={{ color: '#2a2a30' }}>
                {role2025.description}
              </p>

              <div className="milestone-highlights">
                {role2025.highlights.map((h, i) => (
                  <div key={i} className="highlight-bullet">
                    <span className="bullet-dot" style={{ backgroundColor: '#111113' }} />
                    <p className="body-regular" style={{ fontSize: '0.84rem', color: '#333338' }}>
                      {h}
                    </p>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.25rem' }}>
                {role2025.tech.map((t) => (
                  <span key={t} className="editorial-tag" style={{ background: 'rgba(0,0,0,0.06)', color: '#111113', borderColor: 'rgba(0,0,0,0.12)' }}>
                    {t}
                  </span>
                ))}
              </div>
            </PaperSheet>
          </div>

          {/* Milestone 2026 */}
          <div ref={m2026Ref} className="milestone-content-layer" style={{ opacity: 0 }}>
            <div className="milestone-year-badge">2026</div>
            <PaperSheet variant="bone" className="milestone-card-inner">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span className="index-label" style={{ color: '#55555d' }}>CURRENT INITIATIVE</span>
                <span className="caption-text" style={{ color: '#55555d' }}>{role2026.location}</span>
              </div>

              <div>
                <h3 className="project-title" style={{ fontSize: '1.55rem', color: '#111113' }}>
                  {role2026.role}
                </h3>
                <p className="caption-text" style={{ color: '#55555d', marginTop: '0.2rem' }}>
                  {role2026.company}
                </p>
              </div>

              <p className="body-regular" style={{ color: '#2a2a30' }}>
                {role2026.description}
              </p>

              <div className="milestone-highlights">
                {role2026.highlights.map((h, i) => (
                  <div key={i} className="highlight-bullet">
                    <span className="bullet-dot" style={{ backgroundColor: '#111113' }} />
                    <p className="body-regular" style={{ fontSize: '0.84rem', color: '#333338' }}>
                      {h}
                    </p>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.25rem' }}>
                {role2026.tech.map((t) => (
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
