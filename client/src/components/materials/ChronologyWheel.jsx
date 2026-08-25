import React, { forwardRef } from 'react';

export const ChronologyWheel = forwardRef(({ roles = [], className = '', ...props }, ref) => {
  // 72 precision dial calibration ticks (every 5 degrees)
  const ticks = Array.from({ length: 72 }, (_, i) => i * 5);

  const role1 = roles[0] || {};
  const role2 = roles[1] || {};
  const role3 = roles[2] || {};

  const getCleanYear = (roleObj, fallback) => {
    if (!roleObj) return fallback;
    if (roleObj.year) return roleObj.year;
    if (roleObj.period) {
      const match = roleObj.period.match(/\b(20\d{2})\b/);
      if (match) return match[1];
    }
    return fallback;
  };

  const formatTag = (roleObj, fallbackRole, fallbackCompany) => {
    const r = (roleObj.role || fallbackRole).toUpperCase();
    const c = (roleObj.company || fallbackCompany).toUpperCase();
    return `${r} // ${c}`;
  };

  const year1 = getCleanYear(role1, '2023');
  const tag1 = formatTag(role1, 'B.TECH IN CSE', 'NIT RAIPUR');

  const year2 = getCleanYear(role2, '2024');
  const tag2 = formatTag(role2, 'PROBLEM SOLVING', 'CODECHEF');

  const year3 = getCleanYear(role3, '2026');
  const tag3 = formatTag(role3, 'CORE COORDINATOR', 'ECLECTIKA');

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

            {/* Reusable Curved Arc Path for Tag along outer perimeter (Radius 395) */}
            <path
              id="wheelTagArc"
              d="M 779,221 A 395,395 0 0,1 779,779"
              fill="none"
            />

            {/* Reusable Curved Arc Path for Year Badge (Radius 440) */}
            <path
              id="wheelYearArc"
              d="M 811,189 A 440,440 0 0,1 811,811"
              fill="none"
            />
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
              EPOCH 01: 2023 (Anchored at 0 deg -> aligned at 3 o'clock initially)
             ===================================================================== */}
          <g transform="rotate(0, 500, 500)">
            {/* Inner Spoke Line (Stops before the curved text area so text never gets crossed) */}
            <line x1="565" y1="500" x2="805" y2="500" stroke="#151518" strokeWidth="2.5" />
            <circle cx="805" cy="500" r="4" fill="#151518" />

            {/* Outer Rim Spoke Tick (Starts after year) */}
            <line x1="966" y1="500" x2="985" y2="500" stroke="#151518" strokeWidth="3" />
            <circle cx="975" cy="500" r="3.5" fill="#151518" />
            
            {/* Curved Year Label along Outer Perimeter */}
            <text className="wheel-curved-year">
              <textPath href="#wheelYearArc" startOffset="50%" textAnchor="middle">
                {year1}
              </textPath>
            </text>

            {/* Curved Role/Tag along Concentric Arc Track */}
            <text className="wheel-curved-tag">
              <textPath href="#wheelTagArc" startOffset="50%" textAnchor="middle">
                {tag1}
              </textPath>
            </text>
          </g>

          {/* =====================================================================
              EPOCH 02: 2024 / 2025 (Anchored at -120 deg -> arrives at +120 rotation)
             ===================================================================== */}
          <g transform="rotate(-120, 500, 500)">
            {/* Inner Spoke Line */}
            <line x1="565" y1="500" x2="805" y2="500" stroke="#151518" strokeWidth="2.5" />
            <circle cx="805" cy="500" r="4" fill="#151518" />

            {/* Outer Rim Spoke Tick */}
            <line x1="966" y1="500" x2="985" y2="500" stroke="#151518" strokeWidth="3" />
            <circle cx="975" cy="500" r="3.5" fill="#151518" />
            
            <text className="wheel-curved-year">
              <textPath href="#wheelYearArc" startOffset="50%" textAnchor="middle">
                {year2}
              </textPath>
            </text>

            <text className="wheel-curved-tag">
              <textPath href="#wheelTagArc" startOffset="50%" textAnchor="middle">
                {tag2}
              </textPath>
            </text>
          </g>

          {/* =====================================================================
              EPOCH 03: 2026 (Anchored at -240 deg -> arrives at +240 rotation)
             ===================================================================== */}
          <g transform="rotate(-240, 500, 500)">
            {/* Inner Spoke Line */}
            <line x1="565" y1="500" x2="805" y2="500" stroke="#151518" strokeWidth="2.5" />
            <circle cx="805" cy="500" r="4" fill="#151518" />

            {/* Outer Rim Spoke Tick */}
            <line x1="966" y1="500" x2="985" y2="500" stroke="#151518" strokeWidth="3" />
            <circle cx="975" cy="500" r="3.5" fill="#151518" />
            
            <text className="wheel-curved-year">
              <textPath href="#wheelYearArc" startOffset="50%" textAnchor="middle">
                {year3}
              </textPath>
            </text>

            <text className="wheel-curved-tag">
              <textPath href="#wheelTagArc" startOffset="50%" textAnchor="middle">
                {tag3}
              </textPath>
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
