import React, { forwardRef } from 'react';

export const ChronologyWheel = forwardRef(({ className = '', ...props }, ref) => {
  // 72 precision dial calibration ticks (every 5 degrees)
  const ticks = Array.from({ length: 72 }, (_, i) => i * 5);

  return (
    <div className={`chronology-wheel-container ${className}`}>
      {/* Pure rotating element controlled by GSAP */}
      <div ref={ref} className="chronology-wheel-rotator" {...props}>
        <svg 
          viewBox="0 0 1000 1000" 
          className="chronology-wheel-svg"
        >
          <defs>
            {/* Warm Archival Bone Paper Gradient */}
            <radialGradient id="bonePaperGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fbf9f4" />
              <stop offset="75%" stopColor="#ede6d6" />
              <stop offset="100%" stopColor="#ded3be" />
            </radialGradient>
          </defs>

          {/* Heavy Bone Paper Disc Base */}
          <circle 
            cx="500" 
            cy="500" 
            r="485" 
            fill="url(#bonePaperGrad)" 
            stroke="#151518" 
            strokeWidth="3"
          />

          {/* Architectural Concentric Rings */}
          <circle cx="500" cy="500" r="455" fill="none" stroke="rgba(21, 21, 24, 0.2)" strokeWidth="1.5" />
          <circle cx="500" cy="500" r="425" fill="none" stroke="rgba(21, 21, 24, 0.12)" strokeWidth="1" strokeDasharray="4,4" />
          <circle cx="500" cy="500" r="330" fill="none" stroke="rgba(21, 21, 24, 0.18)" strokeWidth="1.5" />
          <circle cx="500" cy="500" r="230" fill="none" stroke="rgba(21, 21, 24, 0.1)" strokeWidth="1" strokeDasharray="3,6" />
          
          {/* 72 Precision Perimeter Tick Marks */}
          {ticks.map((deg) => {
            const isEpoch = deg % 120 === 0;
            const isMajor = deg % 30 === 0;
            const length = isEpoch ? 28 : isMajor ? 16 : 8;
            return (
              <line
                key={deg}
                x1="500"
                y1={500 - 485}
                x2="500"
                y2={500 - 485 + length}
                stroke="#151518"
                strokeWidth={isEpoch ? 3 : isMajor ? 1.8 : 0.9}
                strokeOpacity={isEpoch ? 0.95 : isMajor ? 0.55 : 0.25}
                transform={`rotate(${deg}, 500, 500)`}
              />
            );
          })}

          {/* =====================================================================
              EPOCH 01: 2024 (Anchored at 0 deg -> aligned at 3 o'clock initially)
             ===================================================================== */}
          <g transform="rotate(0, 500, 500)">
            <line x1="860" y1="500" x2="985" y2="500" stroke="#151518" strokeWidth="3.5" />
            <circle cx="930" cy="500" r="6" fill="#151518" />
            <text x="840" y="490" textAnchor="end" className="wheel-node-year">
              2024
            </text>
            <text x="840" y="515" textAnchor="end" className="wheel-node-tag">
              OPEN SOURCE CORE // UI PRIMITIVES
            </text>
          </g>

          {/* =====================================================================
              EPOCH 02: 2025 (Anchored at -120 deg -> arrives at 3 o'clock on +120 rotation)
             ===================================================================== */}
          <g transform="rotate(-120, 500, 500)">
            <line x1="860" y1="500" x2="985" y2="500" stroke="#151518" strokeWidth="3.5" />
            <circle cx="930" cy="500" r="6" fill="#151518" />
            <text x="840" y="490" textAnchor="end" className="wheel-node-year">
              2025
            </text>
            <text x="840" y="515" textAnchor="end" className="wheel-node-tag">
              RESEARCH FELLOWSHIP // TACTILE HCI
            </text>
          </g>

          {/* =====================================================================
              EPOCH 03: 2026 (Anchored at -240 deg -> arrives at 3 o'clock on +240 rotation)
             ===================================================================== */}
          <g transform="rotate(-240, 500, 500)">
            <line x1="860" y1="500" x2="985" y2="500" stroke="#151518" strokeWidth="3.5" />
            <circle cx="930" cy="500" r="6" fill="#151518" />
            <text x="840" y="490" textAnchor="end" className="wheel-node-year">
              2026
            </text>
            <text x="840" y="515" textAnchor="end" className="wheel-node-tag">
              STUDIO OBSIDIAN // MULTI-USER CANVAS
            </text>
          </g>

          {/* Inner Brass Center Hub */}
          <circle cx="500" cy="500" r="65" fill="none" stroke="#151518" strokeWidth="2" />
          <circle cx="500" cy="500" r="36" fill="#151518" />
          <circle cx="500" cy="500" r="10" fill="#fbf9f4" />
        </svg>
      </div>
    </div>
  );
});

ChronologyWheel.displayName = 'ChronologyWheel';
