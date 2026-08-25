import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { usePortfolio } from '../../context/PortfolioContext';
import { PaperDinoGame } from './PaperDinoGame';

// Shared tear path from NavHookLayer — ensures identical paper grain edge
const TEAR_X = [
  { y: 0, x: 50.0 }, { y: 3, x: 50.4 }, { y: 6, x: 49.7 }, { y: 9, x: 50.5 },
  { y: 12, x: 49.8 }, { y: 15, x: 50.4 }, { y: 18, x: 49.6 }, { y: 21, x: 50.5 },
  { y: 24, x: 49.9 }, { y: 27, x: 50.4 }, { y: 30, x: 49.7 }, { y: 33, x: 50.5 },
  { y: 36, x: 49.8 }, { y: 39, x: 50.3 }, { y: 42, x: 49.6 }, { y: 45, x: 50.4 },
  { y: 48, x: 49.9 }, { y: 51, x: 50.5 }, { y: 54, x: 49.7 }, { y: 57, x: 50.3 },
  { y: 60, x: 49.8 }, { y: 63, x: 50.4 }, { y: 66, x: 49.6 }, { y: 69, x: 50.3 },
  { y: 72, x: 49.9 }, { y: 75, x: 50.5 }, { y: 78, x: 49.7 }, { y: 81, x: 50.4 },
  { y: 84, x: 49.6 }, { y: 87, x: 50.3 }, { y: 90, x: 49.8 }, { y: 93, x: 50.5 },
  { y: 96, x: 49.9 }, { y: 100, x: 50.0 }
];

const LEFT_CLIP = `polygon(0% 0%, ${TEAR_X.map((p) => `${p.x}% ${p.y}%`).join(', ')}, 0% 100%)`;
const RIGHT_CLIP = `polygon(${TEAR_X.map((p) => `${p.x}% ${p.y}%`).join(', ')}, 100% 100%, 100% 0%)`;

export const PaperLoaderScreen = () => {
  const { loading, isLive, retryFetch } = usePortfolio();
  const [isTornAway, setIsTornAway] = useState(false);
  const [progress, setProgress] = useState(15);
  const [showErrorGame, setShowErrorGame] = useState(false);

  const containerRef = useRef(null);
  const leftPanelRef = useRef(null);
  const rightPanelRef = useRef(null);
  const contentRef = useRef(null);

  // Set clip paths at mount
  useEffect(() => {
    if (leftPanelRef.current) leftPanelRef.current.style.clipPath = LEFT_CLIP;
    if (rightPanelRef.current) rightPanelRef.current.style.clipPath = RIGHT_CLIP;
  }, []);

  // Progress simulation & fallback timeout while loading
  useEffect(() => {
    if (!loading) {
      setProgress(100);
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev < 85) return prev + Math.floor(Math.random() * 12 + 6);
        return prev;
      });
    }, 180);

    // If loading exceeds 3.5 seconds and still not connected, automatically open Dino Game
    const errorTimer = setTimeout(() => {
      if (!isLive) {
        setShowErrorGame(true);
      }
    }, 3500);

    return () => {
      clearInterval(interval);
      clearTimeout(errorTimer);
    };
  }, [loading, isLive]);

  // Automatically trigger Dino Game if connection fails / backend is offline
  useEffect(() => {
    if (!loading && !isLive && !isTornAway && !showErrorGame) {
      const timer = setTimeout(() => {
        setShowErrorGame(true);
      }, 350);
      return () => clearTimeout(timer);
    }
  }, [loading, isLive, isTornAway, showErrorGame]);

  // Execute Physical Paper Tear Transition
  const tearAndOpen = () => {
    const left = leftPanelRef.current;
    const right = rightPanelRef.current;
    const content = contentRef.current;
    if (!left || !right) {
      setIsTornAway(true);
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setIsTornAway(true);
      }
    });

    // 1. Fade out the loader content smoothly
    if (content) {
      tl.to(content, {
        opacity: 0,
        y: -20,
        duration: 0.35,
        ease: 'power2.inOut'
      }, 0);
    }

    // 2. Physical paper tear sound/visual split
    tl.to(left, {
      xPercent: -108,
      rotation: -1.8,
      duration: 1.1,
      ease: 'power3.inOut'
    }, 0.2);

    tl.to(right, {
      xPercent: 108,
      rotation: 1.8,
      duration: 1.1,
      ease: 'power3.inOut'
    }, 0.2);
  };

  // Automatically trigger tear when loading completes successfully (only if not in game mode)
  useEffect(() => {
    if (!loading && isLive && !isTornAway && !showErrorGame) {
      const timer = setTimeout(() => {
        tearAndOpen();
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [loading, isLive, isTornAway, showErrorGame]);

  if (isTornAway) return null;

  return (
    <div ref={containerRef} className="paper-loader-viewport">
      
      {/* ── Left Torn Paper Half ──────────────────────────────────── */}
      <div ref={leftPanelRef} className="loader-paper-panel panel-left" />

      {/* ── Right Torn Paper Half ─────────────────────────────────── */}
      <div ref={rightPanelRef} className="loader-paper-panel panel-right" />

      {/* ── Center Content Layer (Floating on Paper Surface) ─────── */}
      <div ref={contentRef} className="loader-paper-content-container">
        
        {!showErrorGame ? (
          /* Normal Archival Hand-Drawn Loading State */
          <div className="loader-sketch-card">
            
            {/* Cursive "Loading..." title */}
            <h2 className="loader-cursive-heading">Loading...</h2>

            {/* Organic Wavy Hand-Drawn Progress Bar */}
            <div className="wavy-ink-progress-wrapper">
              <svg 
                className="wavy-ink-svg-border" 
                viewBox="0 0 340 38" 
                preserveAspectRatio="none"
              >
                {/* Hand-drawn organic rectangle path with rough ink contours */}
                <path
                  d="M 5,6 
                     Q 85,3 170,5 
                     Q 255,7 335,4 
                     Q 338,18 335,32 
                     Q 255,35 170,33 
                     Q 85,36 5,34 
                     Q 2,20 5,6 Z"
                  fill="none"
                  stroke="#1c1b18"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Liquid Ink Fill */}
              <div 
                className="wavy-ink-fill"
                style={{ width: `${Math.min(100, progress)}%` }}
              />
            </div>

            {/* Status note */}
            <div className="loader-status-caption">
              <span className="loader-status-dot" />
              <span className="loader-status-text">
                {isLive 
                  ? 'Synchronized with MongoDB Atlas. Unfolding monograph...' 
                  : 'Syncing archival monograph from database...'}
              </span>
            </div>

            {/* Offline escape trigger if user doesn't want to wait */}
            <button
              type="button"
              className="loader-offline-skip-btn"
              onClick={() => setShowErrorGame(true)}
            >
              Backend taking time? Play Dino Runner →
            </button>

          </div>
        ) : (
          /* Fallback Archival Dinosaur Runner Mini-Game */
          <PaperDinoGame
            onRetryConnection={() => {
              setShowErrorGame(false);
              setProgress(20);
              retryFetch?.();
            }}
            onProceedOffline={() => {
              tearAndOpen();
            }}
          />
        )}

      </div>

    </div>
  );
};
