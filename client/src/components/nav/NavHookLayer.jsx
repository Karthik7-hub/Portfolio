/**
 * NavigationTransition — Physical Paper Tear
 *
 * One warm bone-paper sheet drops from above, settles, then tears open
 * from an irregular central seam, revealing the destination section.
 *
 * Technique:
 *   - Two halves sharing the same full-viewport container
 *   - Both use CSS clip-path with the same irregular tear path
 *     (left piece: clips to left of tear edge | right piece: clips to right)
 *   - Together they appear as ONE continuous sheet
 *   - On tear: left slides left, right slides right — gap widens, revealing target
 *   - filter:drop-shadow gives the torn edge a physical thickness illusion
 *
 * Paper material layers:
 *   base warm bone → grain noise → directional fiber lines → surface light
 *
 * Exposes window.__navTransition.play(target) — Header calls this directly.
 */

import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// ── Shared tear path ────────────────────────────────────────────────────────
// ONE tear line: both pieces share exactly the same edge.
// Left piece clips UP TO x%, right piece clips FROM x% — zero gap.
// The visible seam only widens as the pieces pull apart.
// Deviations ±0.6% of 50% center = looks like a subtle fiber edge, not a saw.
const TEAR_X = [
  { y: 0, x: 50.0 },
  { y: 3, x: 50.4 },
  { y: 6, x: 49.7 },
  { y: 9, x: 50.5 },
  { y: 12, x: 49.8 },
  { y: 15, x: 50.4 },
  { y: 18, x: 49.6 },
  { y: 21, x: 50.5 },
  { y: 24, x: 49.9 },
  { y: 27, x: 50.4 },
  { y: 30, x: 49.7 },
  { y: 33, x: 50.5 },
  { y: 36, x: 49.8 },
  { y: 39, x: 50.3 },
  { y: 42, x: 49.6 },
  { y: 45, x: 50.4 },
  { y: 48, x: 49.9 },
  { y: 51, x: 50.5 },
  { y: 54, x: 49.7 },
  { y: 57, x: 50.3 },
  { y: 60, x: 49.8 },
  { y: 63, x: 50.4 },
  { y: 66, x: 49.6 },
  { y: 69, x: 50.3 },
  { y: 72, x: 49.9 },
  { y: 75, x: 50.5 },
  { y: 78, x: 49.7 },
  { y: 81, x: 50.4 },
  { y: 84, x: 49.8 },
  { y: 87, x: 50.4 },
  { y: 90, x: 49.7 },
  { y: 93, x: 50.3 },
  { y: 96, x: 49.9 },
  { y: 100, x: 50.0 },
];

// Left piece — clips up to the shared tear line
const LEFT_CLIP = `polygon(0% 0%, ${TEAR_X.map(p => `${p.x}% ${p.y}%`).join(', ')
  }, 0% 100%)`;

// Right piece — clips from 0.5% BEFORE the tear line so it overlaps
// slightly under the left piece. Left panel sits on z-index:1 so the
// overlap is invisible, but the anti-aliasing gap is fully eliminated.
const RIGHT_CLIP = `polygon(${TEAR_X.map(p => `${(p.x - 0.5).toFixed(2)}% ${p.y}%`).join(', ')
  }, 100% 100%, 100% 0%)`;


// ── Resolve scroll target ────────────────────────────────────────────────────
function resolveTarget(target) {
  if (target === '#intro') return 0;
  if (target === '#about') {
    const trigger = ScrollTrigger.getById('intro-about-trigger') || ScrollTrigger.getById('intro-about-trigger-mobile');
    return trigger ? Math.round(trigger.start + 850) : 850;
  }
  const el = document.querySelector(target);
  if (!el) return null;
  const match = ScrollTrigger.getAll().find(t => t.trigger === el);
  return match
    ? match.start
    : Math.round(el.getBoundingClientRect().top + window.scrollY);
}

// ── Component ────────────────────────────────────────────────────────────────
export const NavigationTransition = () => {
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const busyRef = useRef(false);

  useEffect(() => {
    const leftEl = leftRef.current;
    const rightEl = rightRef.current;
    if (!leftEl || !rightEl) return;

    // Apply the irregular tear clip-paths
    leftEl.style.clipPath = LEFT_CLIP;
    rightEl.style.clipPath = RIGHT_CLIP;

    // Park both halves above viewport immediately — no flash on load
    gsap.set(leftEl, { y: '-102%', x: '0%', rotation: 0 });
    gsap.set(rightEl, { y: '-102%', x: '0%', rotation: 0 });

    // ── Expose global API ──────────────────────────────────────────────────
    window.__navTransition = {
      play(target) {
        if (busyRef.current) return;

        const scrollY = resolveTarget(target);
        if (scrollY === null) return;
        if (Math.abs(scrollY - window.scrollY) < 20) return; // already there

        busyRef.current = true;
        window.__navHookActive = true;

        // Safety unlock — if GSAP timeline never completes (e.g. rapid re-mount)
        const safetyTimer = setTimeout(() => {
          busyRef.current = false;
          window.__navHookActive = false;
          gsap.set([leftEl, rightEl], { y: '-102%', x: '0%', rotation: 0 });
        }, 2500);

        gsap.killTweensOf([leftEl, rightEl]);

        // Reset panels to start position (above viewport)
        gsap.set(leftEl, { y: '-102%', x: '0%', rotation: 0 });
        gsap.set(rightEl, { y: '-102%', x: '0%', rotation: 0 });

        const onDone = () => {
          clearTimeout(safetyTimer);
          busyRef.current = false;
          window.__navHookActive = false;
          // Park above for next click
          gsap.set([leftEl, rightEl], { y: '-102%', x: '0%', rotation: 0 });
        };

        gsap.timeline({ onComplete: onDone })

          // ── PHASE 1: PAPER FALLS AS ONE SHEET ────────────────────────
          // Both halves move together — identical timing, no stagger, no tilt
          // They share one tween so they are inseparable during the fall
          .to([leftEl, rightEl], {
            y: '0%',
            duration: 0.48,
            ease: 'power4.in',
          }, 0)

          // ── Micro-settle: inertia overshoot then flatten ───────────────
          .to([leftEl, rightEl], {
            y: '2%',
            duration: 0.10,
            ease: 'power1.out',
          }, 0.48)
          .to([leftEl, rightEl], {
            y: '0%',
            duration: 0.10,
            ease: 'power2.out',
          }, 0.58)

          // ── TELEPORT while paper covers viewport (~t=0.60) ───────────
          .call(() => {
            document.documentElement.scrollTop = scrollY;
            document.body.scrollTop = scrollY;
            setTimeout(() => {
              if (window.__lenis) {
                window.__lenis.scrollTo(scrollY, { immediate: true });
              }
              ScrollTrigger.refresh();
            }, 90);
          }, null, 0.60)

          // ── PHASE 2: TEAR OPENS ────────────────────────────────────────
          // Now they diverge: left goes left, right goes right
          // Slight rotation only HERE (paper pieces peel away)
          .to(leftEl, {
            x: '-110%',
            rotation: -1.8,
            duration: 0.52,
            ease: 'power3.inOut',
          }, 0.76)
          .to(rightEl, {
            x: '110%',
            rotation: 1.8,
            duration: 0.52,
            ease: 'power3.inOut',
          }, 0.79); // 30ms stagger so tear initiates from left side

      },
    };

    return () => {
      delete window.__navTransition;
    };
  }, []); // [] = runs once; refs are stable

  return (
    <div className="nav-transition-layer" aria-hidden="true">

      {/* LEFT torn half */}
      <div ref={leftRef} className="nav-page-panel nav-page-left">
        {/* Layered paper material */}
        <div className="nav-paper-grain" />
        <div className="nav-paper-fibers" />
        <div className="nav-paper-light" />
      </div>

      {/* RIGHT torn half */}
      <div ref={rightRef} className="nav-page-panel nav-page-right">
        <div className="nav-paper-grain" />
        <div className="nav-paper-fibers" />
        <div className="nav-paper-light" />
      </div>

    </div>
  );
};
