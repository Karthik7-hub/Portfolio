/**
 * useNavHook — Physical Page Transition Navigation Controller
 *
 * On nav click:
 *   1. Both panels fall from above to cover viewport
 *   2. Document scrolls to target (native window.scrollTo — reliable)
 *   3. Panels open left/right from center seam — target revealed
 */

import { useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useNavHook = () => {
  const isAnimating = useRef(false);
  const leftElRef = useRef(null);
  const rightElRef = useRef(null);

  // NavigationTransition calls this once refs are mounted
  const registerRefs = useCallback((leftEl, rightEl) => {
    leftElRef.current = leftEl;
    rightElRef.current = rightEl;
  }, []);

  // Resolve real pixel scroll-Y for a nav hash
  const resolveScrollTarget = (target) => {
    if (target === '#intro') return 0;

    if (target === '#about') {
      const trigger = ScrollTrigger.getById('intro-about-trigger') || ScrollTrigger.getById('intro-about-trigger-mobile');
      return trigger ? Math.round(trigger.start + 850) : 850;
    }

    const element = document.querySelector(target);
    if (!element) return null;

    const allTriggers = ScrollTrigger.getAll();
    const match = allTriggers.find((t) => t.trigger === element);
    return match
      ? match.start
      : Math.round(element.getBoundingClientRect().top + window.scrollY);
  };

  const navigate = useCallback((target) => {
    // Guard: block re-entrant calls while animating
    if (isAnimating.current) return;

    const scrollTarget = resolveScrollTarget(target);
    if (scrollTarget === null) return;
    if (Math.abs(scrollTarget - window.scrollY) < 20) return; // already there

    const leftEl  = leftElRef.current;
    const rightEl = rightElRef.current;

    // If panels aren't mounted yet, fall back to plain Lenis scroll
    if (!leftEl || !rightEl) {
      if (window.__lenis) {
        window.__lenis.scrollTo(scrollTarget, { duration: 1.2 });
      } else {
        window.scrollTo({ top: scrollTarget, behavior: 'smooth' });
      }
      return;
    }

    isAnimating.current = true;
    window.__navHookActive = true;

    // Safety: auto-clear lock after 2s in case something goes wrong
    const safetyTimer = setTimeout(() => {
      isAnimating.current = false;
      window.__navHookActive = false;
    }, 2000);

    // Kill any leftover tweens
    gsap.killTweensOf([leftEl, rightEl]);

    // ── INITIAL STATE: park panels above viewport ─────────────────────────
    // Use gsap.set with y string values — no CSS transform conflict
    gsap.set(leftEl,  { y: '-102%', x: '0%',   rotation: 0, clearProps: 'none' });
    gsap.set(rightEl, { y: '-102%', x: '0%',   rotation: 0, clearProps: 'none' });

    const onDone = () => {
      clearTimeout(safetyTimer);
      isAnimating.current = false;
      window.__navHookActive = false;
      // Park panels back above viewport (ready for next nav click)
      gsap.set(leftEl,  { y: '-102%', x: '0%', rotation: 0 });
      gsap.set(rightEl, { y: '-102%', x: '0%', rotation: 0 });
    };

    gsap.timeline({ onComplete: onDone })

      // ── PHASE 1: FALL ───────────────────────────────────────────────────
      // Left panel falls (power4.in = heavy editorial weight)
      .to(leftEl, {
        y: '0%',
        rotation: -0.6,
        duration: 0.42,
        ease: 'power4.in',
      }, 0)
      // Right panel follows 20ms later (slight weight stagger)
      .to(rightEl, {
        y: '0%',
        rotation: 0.6,
        duration: 0.42,
        ease: 'power4.in',
      }, 0.02)

      // ── Micro-settle (paper inertia — small overshoot) ────────────────
      .to([leftEl, rightEl], {
        y: '2%',
        rotation: 0,
        duration: 0.10,
        ease: 'power1.out',
      }, 0.44)
      .to([leftEl, rightEl], {
        y: '0%',
        duration: 0.10,
        ease: 'power2.out',
      }, 0.54)

      // ── PHASE 2: TELEPORT (panels fully cover viewport at ~t=0.52) ─────
      // Use native scrollTo — does NOT depend on Lenis being in any state
      .call(() => {
        window.scrollTo({ top: scrollTarget });
        // Refresh ScrollTrigger after 80ms so pinned sections recalculate
        setTimeout(() => ScrollTrigger.refresh(), 80);
      }, null, 0.52)

      // ── PHASE 3: OPEN — panels part from center seam ───────────────────
      .to(leftEl, {
        x: '-105%',
        rotation: -1.2,
        duration: 0.46,
        ease: 'power3.inOut',
      }, 0.68)
      .to(rightEl, {
        x: '105%',
        rotation: 1.2,
        duration: 0.46,
        ease: 'power3.inOut',
      }, 0.68);

  }, []); // no deps — uses refs directly

  return { navigate, registerRefs };
};
