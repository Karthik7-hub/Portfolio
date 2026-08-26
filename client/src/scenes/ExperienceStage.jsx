import React, { useRef, useLayoutEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePortfolio } from '../context/PortfolioContext';
import { PaperSheet } from '../components/materials/PaperSheet';
import { ChronologyWheel } from '../components/materials/ChronologyWheel';

gsap.registerPlugin(ScrollTrigger);

export const ExperienceStage = () => {
  const { experience, profile } = usePortfolio();
  const containerRef = useRef(null);
  const layoutRef = useRef(null);
  const wheelWrapperRef = useRef(null);
  const wheelRef = useRef(null);
  const markerRef = useRef(null);

  const rawRoles = experience?.roles || [];

  // Sort roles chronologically (2023 -> 2025 -> 2026) for consistent wheel & list flow
  const sortedRoles = [...rawRoles].sort((a, b) => {
    const yA = parseInt((a.year || a.period || '').match(/\b(20\d{2})\b/)?.[1] || '0', 10);
    const yB = parseInt((b.year || b.period || '').match(/\b(20\d{2})\b/)?.[1] || '0', 10);
    return yA - yB;
  });

  const getCleanYear = (roleObj, fallback) => {
    if (!roleObj) return fallback;
    if (roleObj.year) return roleObj.year;
    if (roleObj.period) {
      const match = roleObj.period.match(/\b(20\d{2})\b/);
      if (match) return match[1];
    }
    return fallback;
  };

  const role1 = sortedRoles[0] || {};
  const role2 = sortedRoles[1] || {};
  const role3 = sortedRoles[2] || {};

  const year1 = getCleanYear(role1, '2023');
  const year2 = getCleanYear(role2, '2025');
  const year3 = getCleanYear(role3, '2026');

  const [activeYear, setActiveYear] = useState(year1);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(containerRef);

    mm.add('(min-width: 901px)', () => {
      const stageEl = containerRef.current;
      const readerEl = stageEl?.querySelector('.experience-milestone-reader');
      if (!readerEl) return;

      const cardEls = readerEl.querySelectorAll('.milestone-content-layer');
      if (cardEls.length < 3) return;

      // Set initial stair positions for card deck:
      // Card 1: Front (y: 0, scale: 1.0, opacity: 1, zIndex: 10)
      // Card 2: Stair 2 (y: 25px, scale: 0.94, opacity: 0.35, zIndex: 5)
      // Card 3: Stair 3 (y: 50px, scale: 0.88, opacity: 0.15, zIndex: 2)
      gsap.set(cardEls[0], { y: 0, scale: 1.0, opacity: 1, zIndex: 10 });
      gsap.set(cardEls[1], { y: 25, scale: 0.94, opacity: 0.35, zIndex: 5 });
      gsap.set(cardEls[2], { y: 50, scale: 0.88, opacity: 0.15, zIndex: 2 });

      if (layoutRef.current) gsap.set(layoutRef.current, { y: 0 });

      // Initial wheel rotation & internal position
      gsap.set(wheelWrapperRef.current, { y: 0 });
      gsap.set(markerRef.current, { y: 0 });
      gsap.set(wheelRef.current, { rotation: 0, x: 0 });

      // 25% VELOCITY RATIO MODEL
      // Document scroll duration = 1000px
      // Outer visual movement (net viewport delta) = 250px (25% ratio)
      // Required layout counter-transform = 750px
      // Internal Animation = 100% (Wheel 0° -> 240°, Cards 2023 -> 2025 -> 2026)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageEl,
          start: 'top 30%',
          end: '+=1000',
          pin: false,
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            if (p < 0.35) {
              setActiveYear(year1);
            } else if (p < 0.70) {
              setActiveYear(year2);
            } else {
              setActiveYear(year3);
            }
          },
        },
      });

      // 1. Velocity Ratio Transform: 750px over 1000px scroll (yields 250px net viewport movement)
      if (layoutRef.current) {
        tl.to(layoutRef.current, { y: 750, ease: 'none', duration: 1.0 }, 0);
      }

      // 2. Internal Animation: Wheel rotation 0deg -> 240deg (100% progress)
      tl.to(wheelRef.current, { rotation: 240, ease: 'none', duration: 1.0 }, 0);

      // 3. Internal Animation: Staircase Deck Card Transitions (100% progress)
      tl.to(cardEls[0], { y: -110, scale: 0.94, opacity: 0, zIndex: 1, ease: 'none', duration: 0.5 }, 0)
        .to(cardEls[1], { y: 0, scale: 1.0, opacity: 1, zIndex: 10, ease: 'none', duration: 0.5 }, 0)
        .to(cardEls[2], { y: 25, scale: 0.94, opacity: 0.35, zIndex: 5, ease: 'none', duration: 0.5 }, 0)

        .to(cardEls[1], { y: -110, scale: 0.94, opacity: 0, zIndex: 2, ease: 'none', duration: 0.5 }, 0.5)
        .to(cardEls[2], { y: 0, scale: 1.0, opacity: 1, zIndex: 10, ease: 'none', duration: 0.5 }, 0.5);
    });

    return () => mm.revert();
  }, [year1, year2, year3]);

  return (
    <div id="experience" ref={containerRef} className="experience-wheel-stage">

      {/* The Entire Visual Stage (Moves at 25% Velocity Ratio) */}
      <div ref={layoutRef} className="experience-visual-composition" style={{ position: 'relative' }}>

        {/* Top Scene Header HUD */}
        <div className="content-constrained" style={{ width: '100%', zIndex: 30 }}>
          <div className="scene-header" style={{ marginBottom: 0 }}>
            <span className="scene-index">
              {profile?.sections?.experience?.index || experience?.index || "04"} / {profile?.sections?.experience?.header || "CAREER CHRONOLOGY"}
            </span>
            <span className="scene-category">
              {profile?.sections?.experience?.category || "CHRONOLOGY DIAL"} // {activeYear} ACTIVE
            </span>
          </div>
        </div>

        {/* Main Viewport Grid: Left = Wheel, Center = Marker, Right = Cards */}
        <div className="content-constrained experience-wheel-layout">

          {/* Left Column: Signature Cropped Chronology Paper Wheel (Vertical Moving Container) */}
          <div ref={wheelWrapperRef} className="experience-wheel-wrapper">
            <ChronologyWheel ref={wheelRef} roles={[role1, role2, role3]} />
          </div>

          {/* Center: Fixed Reading Marker Horizon (Vertical Moving Horizon) */}
          <div ref={markerRef} className="experience-marker-horizon">
            <div className="marker-lens-bead">
              <span className="marker-dot" />
            </div>
            <div className="marker-line" />
          </div>

          {/* Right Column: Active Milestone Reader (Warm Bone Paper Cards in Vertical Sequence) */}
          <div className="experience-milestone-reader">

            {sortedRoles.map((roleObj, index) => {
              const yearStr = getCleanYear(roleObj, index === 0 ? '2023' : index === 1 ? '2025' : '2026');
              const isActive = activeYear === yearStr;

              return (
                <div
                  key={roleObj.role || index}
                  className={`milestone-content-layer ${isActive ? 'active-milestone' : ''}`}
                >
                  <div className="milestone-year-badge">{yearStr}</div>
                  <PaperSheet variant="bone" className="milestone-card-inner">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                      <span className="index-label" style={{ color: '#55555d' }}>{roleObj.category || 'CHRONOLOGY MILESTONE'}</span>
                      <span className="caption-text" style={{ color: '#55555d' }}>{roleObj.location || 'Raipur, Chhattisgarh'}</span>
                    </div>

                    <div>
                      <h3 className="project-title" style={{ fontSize: '1.55rem', color: '#111113' }}>
                        {roleObj.role}
                      </h3>
                      <p className="caption-text" style={{ color: '#55555d', marginTop: '0.2rem' }}>
                        {roleObj.company}
                      </p>
                    </div>

                    <p className="body-regular" style={{ color: '#2a2a30' }}>
                      {roleObj.description}
                    </p>

                    {roleObj.highlights?.length > 0 && (
                      <div className="milestone-highlights">
                        {roleObj.highlights.map((h, i) => (
                          <div key={i} className="highlight-bullet">
                            <span className="bullet-dot" style={{ backgroundColor: '#111113' }} />
                            <p className="body-regular" style={{ fontSize: '0.84rem', color: '#333338' }}>
                              {h}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {roleObj.tech?.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.25rem' }}>
                        {roleObj.tech.map((t) => (
                          <span key={t} className="editorial-tag" style={{ background: 'rgba(0,0,0,0.06)', color: '#111113', borderColor: 'rgba(0,0,0,0.12)' }}>
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </PaperSheet>
                </div>
              );
            })}

          </div>

        </div>

        {/* Bottom Track HUD (Consistent Footer) */}
        <div className="content-constrained" style={{ width: '100%', zIndex: 30, marginTop: '2rem' }}>
          <div className="stage-bottom-hud">
            <span className="caption-text">{profile?.sections?.experience?.footer || '04 // ROTARY CHRONOLOGY DIAL'}</span>
            <span className="caption-text">{profile?.sections?.experience?.hint || 'CONTINUOUS SCRUB TRACK ↓'}</span>
          </div>
        </div>

      </div> {/* End of experience-visual-composition */}
    </div>
  );
};

