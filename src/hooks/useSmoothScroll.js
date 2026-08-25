import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SECTION_ANCHORS = [
  '.pinned-stage-viewport',
  '.cinematic-works-stage',
  '.experience-wheel-stage',
  '.skills-desk-stage',
  '.lab-bookshelf-stage',
  '.writing-single-stage',
  '.the-last-desk-scene',
];

// 6% of viewport — tight enough to avoid false triggers inside pinned stages
const PROXIMITY_PX = () => window.innerHeight * 0.06;

export const useSmoothScroll = () => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const updateTicker = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(500, 33);

    // -------------------------------------------------------------------------
    // PROXIMITY SNAP — arm/disarm velocity pattern
    //
    // How it works:
    //   1. Velocity listener watches Lenis velocity on every frame
    //   2. When velocity drops below threshold → ARM a delayed snap check
    //   3. If velocity rises again before the delay → DISARM (user is still scrolling)
    //   4. If delay elapses without new movement → fire trySnap (one shot)
    //   5. isSnapping blocks all new arms while a snap glide is in progress
    //
    // This avoids the `scrollend` over-firing problem and the double-fire
    // race condition from the previous version.
    // -------------------------------------------------------------------------
    let isSnapping  = false;
    let snapArmed   = false;
    let snapTimeout = null;
    let safetyTimer = null;

    const getSectionTops = () =>
      SECTION_ANCHORS
        .map((sel) => document.querySelector(sel))
        .filter(Boolean)
        .map((el) => Math.round(el.getBoundingClientRect().top + window.scrollY));

    const trySnap = () => {
      snapArmed = false;
      if (isSnapping || window.__navHookActive) return;

      const currentY = window.scrollY;
      const threshold = PROXIMITY_PX();
      const tops = getSectionTops();

      let bestDist = Infinity;
      let target = null;

      for (const top of tops) {
        const dist = Math.abs(currentY - top);
        if (dist < threshold && dist < bestDist) {
          bestDist = dist;
          target = top;
        }
      }

      if (target === null || Math.abs(currentY - target) <= 4) return;

      isSnapping = true;
      clearTimeout(safetyTimer);
      safetyTimer = setTimeout(() => { isSnapping = false; }, 2500);

      lenis.scrollTo(target, {
        duration: 1.3,
        onComplete: () => {
          clearTimeout(safetyTimer);
          isSnapping = false;
        },
      });
    };

    // Lenis velocity listener — pure internal event, no native scroll listener
    lenis.on('scroll', ({ velocity }) => {
      // Block all new arms while a snap is in flight
      if (isSnapping || window.__navHookActive) {
        clearTimeout(snapTimeout);
        snapArmed = false;
        return;
      }

      if (Math.abs(velocity) < 0.03) {
        // Velocity is near zero — arm the snap if not already armed
        if (!snapArmed) {
          snapArmed = true;
          snapTimeout = setTimeout(trySnap, 400); // wait 400ms to confirm stopped
        }
      } else {
        // Still moving — disarm any pending snap
        if (snapArmed) {
          snapArmed = false;
          clearTimeout(snapTimeout);
        }
      }
    });

    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 200);

    return () => {
      clearTimeout(refreshTimer);
      clearTimeout(snapTimeout);
      clearTimeout(safetyTimer);
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
    };
  }, []);
};
