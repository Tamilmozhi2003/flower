import React, { forwardRef } from 'react';

const FlowerSVG = forwardRef(({ flowerType = 'lily', glowIntensity = 5.5 }, ref) => {
  // Render programmatically generated stamens for the Cherry Blossom
  const renderCherryStamens = () => {
    return Array.from({ length: 15 }).map((_, i) => {
      const angle = (i * 360) / 15 + 12;
      const rad = (angle * Math.PI) / 180;
      const x2 = Math.cos(rad) * 35;
      const y2 = Math.sin(rad) * 35;
      return (
        <g key={i} className="center-stamen">
          <line
            x1="0"
            y1="0"
            x2={x2}
            y2={y2}
            stroke="#ff00d0"
            strokeWidth="1.2"
            opacity="0.8"
            filter="url(#neon-glow-soft)"
          />
          <circle
            cx={x2}
            cy={y2}
            r="2.5"
            fill="#ffffff"
            filter="url(#neon-glow-soft)"
          />
        </g>
      );
    });
  };

  // Render opposite leaf pairs branching from the stems
  const renderStemLeafPair = (x, y, angleLeft, angleRight, scale = 1, isLeft = true) => {
    const strokeColor = isLeft ? "#00f0ff" : "#ec4899";
    const fillColor = isLeft ? "url(#leafGradLeft)" : "url(#leafGradRight)";
    return (
      <g className="leaf-pair">
        {/* Left Leaf */}
        <g className="leaf" style={{ transformOrigin: `${x}px ${y}px` }}>
          <ellipse
            cx={x - 22 * scale}
            cy={y - 8 * scale}
            rx={28 * scale}
            ry={16 * scale}
            transform={`rotate(${angleLeft} ${x} ${y})`}
            fill={fillColor}
            stroke={strokeColor}
            strokeWidth="1.5"
            opacity="0.85"
          />
          {/* Leaf Vein */}
          <path
            d={`M ${x} ${y} Q ${x - 22 * scale} ${y - 8 * scale}, ${x - 42 * scale} ${y - 12 * scale}`}
            stroke={strokeColor}
            strokeWidth="1.8"
            fill="none"
            opacity="0.9"
          />
        </g>
        {/* Right Leaf */}
        <g className="leaf" style={{ transformOrigin: `${x}px ${y}px` }}>
          <ellipse
            cx={x + 22 * scale}
            cy={y - 8 * scale}
            rx={28 * scale}
            ry={16 * scale}
            transform={`rotate(${angleRight} ${x} ${y})`}
            fill={fillColor}
            stroke={strokeColor}
            strokeWidth="1.5"
            opacity="0.85"
          />
          {/* Leaf Vein */}
          <path
            d={`M ${x} ${y} Q ${x + 22 * scale} ${y - 8 * scale}, ${x + 42 * scale} ${y - 12 * scale}`}
            stroke={strokeColor}
            strokeWidth="1.8"
            fill="none"
            opacity="0.9"
          />
        </g>
      </g>
    );
  };

  // Render a complete glowing Lily flower head with petals, stamens, and pistil
  const renderLilyFlower = () => {
    return (
      <g className="lily-flower">
        {/* Outer/Back Petals */}
        <g className="petal petal-outer petal-outer-1" style={{ transformOrigin: '0px 0px' }}>
          <path
            d="M 0 0 C -25 25, -70 60, -90 50 C -110 40, -75 10, 0 0 Z"
            fill="url(#lilyGradOuter)"
            stroke="#00f0ff"
            strokeWidth="1.5"
            style={{ mixBlendMode: 'screen' }}
          />
        </g>
        <g className="petal petal-outer petal-outer-2" style={{ transformOrigin: '0px 0px' }}>
          <path
            d="M 0 0 C 25 25, 70 60, 90 50 C 110 40, 75 10, 0 0 Z"
            fill="url(#lilyGradOuter)"
            stroke="#00f0ff"
            strokeWidth="1.5"
            style={{ mixBlendMode: 'screen' }}
          />
        </g>
        <g className="petal petal-outer petal-outer-3" style={{ transformOrigin: '0px 0px' }}>
          <path
            d="M 0 0 C -18 45, -9 80, 0 90 C 9 80, 18 45, 0 0 Z"
            fill="url(#lilyGradOuter)"
            stroke="#7c3aed"
            strokeWidth="1.5"
            style={{ mixBlendMode: 'screen' }}
          />
        </g>

        {/* Middle Petals */}
        <g className="petal petal-middle petal-middle-1" style={{ transformOrigin: '0px 0px' }}>
          <path
            d="M 0 0 C -45 -18, -90 -45, -80 -70 C -70 -95, -25 -55, 0 0 Z"
            fill="url(#lilyGradOuter)"
            stroke="#ec4899"
            strokeWidth="1.8"
            style={{ mixBlendMode: 'screen' }}
          />
        </g>
        <g className="petal petal-middle petal-middle-2" style={{ transformOrigin: '0px 0px' }}>
          <path
            d="M 0 0 C 45 -18, 90 -45, 80 -70 C 70 -95, 25 -55, 0 0 Z"
            fill="url(#lilyGradOuter)"
            stroke="#ec4899"
            strokeWidth="1.8"
            style={{ mixBlendMode: 'screen' }}
          />
        </g>

        {/* Inner Petals */}
        <g className="petal petal-inner petal-inner-1" style={{ transformOrigin: '0px 0px' }}>
          <path
            d="M 0 0 C -25 -55, -55 -100, -45 -115 C -35 -130, -10 -70, 0 0 Z"
            fill="url(#lilyGradInner)"
            stroke="#ffffff"
            strokeWidth="1.5"
            style={{ mixBlendMode: 'screen' }}
          />
          <path
            d="M 0 0 C -20 -50, -40 -85, -45 -115"
            stroke="#00f0ff"
            strokeWidth="1.8"
            fill="none"
            filter="url(#neon-glow-soft)"
          />
        </g>
        <g className="petal petal-inner petal-inner-2" style={{ transformOrigin: '0px 0px' }}>
          <path
            d="M 0 0 C 25 -55, 55 -100, 45 -115 C 35 -130, 10 -70, 0 0 Z"
            fill="url(#lilyGradInner)"
            stroke="#ffffff"
            strokeWidth="1.5"
            style={{ mixBlendMode: 'screen' }}
          />
          <path
            d="M 0 0 C 20 -50, 40 -85, 45 -115"
            stroke="#00f0ff"
            strokeWidth="1.8"
            fill="none"
            filter="url(#neon-glow-soft)"
          />
        </g>
        <g className="petal petal-inner petal-inner-3" style={{ transformOrigin: '0px 0px' }}>
          <path
            d="M 0 0 C -12 -60, -8 -115, 0 -135 C 8 -115, 12 -60, 0 0 Z"
            fill="url(#lilyGradInner)"
            stroke="#ffffff"
            strokeWidth="1.8"
            style={{ mixBlendMode: 'screen' }}
          />
          <path
            d="M 0 0 C 0 -60, 0 -115, 0 -135"
            stroke="#ec4899"
            strokeWidth="2"
            fill="none"
            filter="url(#neon-glow-soft)"
          />
        </g>

        {/* Center/Stamens */}
        <g className="center" style={{ transformOrigin: '0px 0px' }}>
          <path d="M 0 0 Q -10 -35, -20 -70" stroke="#00f0ff" strokeWidth="2.5" fill="none" />
          <ellipse cx="-20" cy="-70" rx="6" ry="3" transform="rotate(-15 -20 -70)" fill="#fff" stroke="#00f0ff" strokeWidth="1.5" filter="url(#neon-glow-soft)" />

          <path d="M 0 0 Q -5 -40, -5 -80" stroke="#00f0ff" strokeWidth="2.5" fill="none" />
          <ellipse cx="-5" cy="-80" rx="6" ry="3" transform="rotate(-5 -5 -80)" fill="#fff" stroke="#00f0ff" strokeWidth="1.5" filter="url(#neon-glow-soft)" />

          <path d="M 0 0 Q 3 -40, 5 -80" stroke="#00f0ff" strokeWidth="2.5" fill="none" />
          <ellipse cx="5" cy="-80" rx="6" ry="3" transform="rotate(5 5 -80)" fill="#fff" stroke="#00f0ff" strokeWidth="1.5" filter="url(#neon-glow-soft)" />

          <path d="M 0 0 Q 10 -35, 20 -70" stroke="#00f0ff" strokeWidth="2.5" fill="none" />
          <ellipse cx="20" cy="-70" rx="6" ry="3" transform="rotate(15 20 -70)" fill="#fff" stroke="#00f0ff" strokeWidth="1.5" filter="url(#neon-glow-soft)" />

          {/* Central Pistil */}
          <path d="M 0 0 C 0 -35, -3 -65, 0 -95" stroke="#34d399" strokeWidth="3" fill="none" filter="url(#neon-glow-soft)" />
          <circle cx="0" cy="-95" r="4" fill="#ffffff" filter="url(#neon-glow-heavy)" />

          {/* Pulse Ring */}
          <circle className="glow-pulse-ring" cx="0" cy="0" r="1" fill="url(#centerGlow)" opacity="0" style={{ mixBlendMode: 'screen', pointerEvents: 'none' }} />
        </g>
      </g>
    );
  };

  return (
    <svg
      ref={ref}
      className="flower-svg"
      viewBox="0 0 800 1000"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        width: '100%',
        height: '100%',
        maxHeight: '90vh',
        maxWidth: '90vw',
        overflow: 'visible',
      }}
    >
      <defs>
        {/* Glow Filters */}
        <filter id="neon-glow-heavy" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation={glowIntensity * 1.8} result="blur1" />
          <feGaussianBlur in="SourceGraphic" stdDeviation={glowIntensity * 4} result="blur2" />
          <feMerge>
            <feMergeNode in="blur2" />
            <feMergeNode in="blur1" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <filter id="neon-glow-soft" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur in="SourceGraphic" stdDeviation={glowIntensity} result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Stem Gradients */}
        <linearGradient id="stemGradCenter" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#1e0b36" stopOpacity="0.8" />
          <stop offset="55%" stopColor="#7c3aed" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#00f0ff" stopOpacity="1" />
        </linearGradient>
        <linearGradient id="stemGradLeft" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1e0b36" stopOpacity="0.8" />
          <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#06b6d4" stopOpacity="1" />
        </linearGradient>
        <linearGradient id="stemGradRight" x1="100%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#1e0b36" stopOpacity="0.8" />
          <stop offset="50%" stopColor="#db2777" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ec4899" stopOpacity="1" />
        </linearGradient>

        {/* Leaf Gradients */}
        <radialGradient id="leafGradLeft" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0f172a" stopOpacity="0.8" />
          <stop offset="70%" stopColor="#1e1b4b" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#00f0ff" stopOpacity="1" />
        </radialGradient>
        <radialGradient id="leafGradRight" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0f172a" stopOpacity="0.8" />
          <stop offset="70%" stopColor="#1e1b4b" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ec4899" stopOpacity="1" />
        </radialGradient>

        {/* Grass Gradient: Vibrant Green to Neon Yellow-Green */}
        <linearGradient id="grassGrad" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#0b2e13" stopOpacity="0.8" />
          <stop offset="60%" stopColor="#22c55e" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#a3e635" stopOpacity="1" />
        </linearGradient>

        {/* Foliage Gradients */}
        <linearGradient id="foliageGradLeft" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#020617" stopOpacity="0.9" />
          <stop offset="70%" stopColor="#1e1b4b" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#0891b2" stopOpacity="1" />
        </linearGradient>
        <linearGradient id="foliageGradRight" x1="100%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#020617" stopOpacity="0.9" />
          <stop offset="70%" stopColor="#1e1b4b" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#0f766e" stopOpacity="1" />
        </linearGradient>

        {/* Lily Radial Gradients */}
        <radialGradient id="lilyGradOuter" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1e1b4b" stopOpacity="0.5" />
          <stop offset="70%" stopColor="#7c3aed" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#00f0ff" stopOpacity="1" />
        </radialGradient>
        <radialGradient id="lilyGradInner" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#020617" stopOpacity="0.6" />
          <stop offset="60%" stopColor="#ec4899" stopOpacity="0.8" />
          <stop offset="95%" stopColor="#00f0ff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
        </radialGradient>

        {/* Cherry Blossom Radial Gradients */}
        <radialGradient id="cherryGradOuter" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#311042" stopOpacity="0.6" />
          <stop offset="75%" stopColor="#db2777" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#ec4899" stopOpacity="1" />
        </radialGradient>
        <radialGradient id="cherryGradInner" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1e1b4b" stopOpacity="0.6" />
          <stop offset="65%" stopColor="#e879f9" stopOpacity="0.85" />
          <stop offset="95%" stopColor="#e0f2fe" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
        </radialGradient>

        {/* Stamen/Pistil Gradients */}
        <radialGradient id="centerGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="40%" stopColor="#00f0ff" />
          <stop offset="100%" stopColor="#0055ff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* ================= 1. ELEGANT BACKGROUND GRASS ================= */}
      <g className="grass-layer" opacity="0.85">
        {/* Left Grass Blades (Tapered, Thin & Curved Outward) */}
        <path
          className="grass-blade grass-left-1"
          d="M 220 950 C 130 700, 90 450, 80 200 C 95 450, 140 700, 230 950 Z"
          fill="url(#grassGrad)"
          stroke="#22c55e"
          strokeWidth="0.8"
          filter="url(#neon-glow-soft)"
        />
        <path
          className="grass-blade grass-left-2"
          d="M 190 950 C 120 750, 90 500, 100 350 C 109 500, 135 750, 199 950 Z"
          fill="url(#grassGrad)"
          stroke="#22c55e"
          strokeWidth="0.5"
        />
        <path
          className="grass-blade grass-left-3"
          d="M 250 950 C 180 700, 140 450, 130 250 C 145 450, 185 700, 259 950 Z"
          fill="url(#grassGrad)"
          stroke="#22c55e"
          strokeWidth="0.5"
        />
        <path
          className="grass-blade grass-left-4"
          d="M 160 950 C 100 800, 60 650, 70 500 C 78 650, 115 800, 168 950 Z"
          fill="url(#grassGrad)"
          stroke="#22c55e"
          strokeWidth="0.5"
        />
        <path
          className="grass-blade grass-left-5"
          d="M 140 950 C 90 880, 50 780, 60 650 C 68 780, 95 880, 147 950 Z"
          fill="url(#grassGrad)"
          stroke="#22c55e"
          strokeWidth="0.5"
        />

        {/* Right Grass Blades (Tapered, Thin & Curved Outward) */}
        <path
          className="grass-blade grass-right-1"
          d="M 580 950 C 670 700, 710 450, 720 200 C 705 450, 660 700, 570 950 Z"
          fill="url(#grassGrad)"
          stroke="#22c55e"
          strokeWidth="0.8"
          filter="url(#neon-glow-soft)"
        />
        <path
          className="grass-blade grass-right-2"
          d="M 610 950 C 680 750, 710 500, 700 350 C 691 500, 665 750, 601 950 Z"
          fill="url(#grassGrad)"
          stroke="#22c55e"
          strokeWidth="0.5"
        />
        <path
          className="grass-blade grass-right-3"
          d="M 550 950 C 630 700, 670 450, 680 250 C 655 450, 610 700, 530 950 Z"
          fill="url(#grassGrad)"
          stroke="#22c55e"
          strokeWidth="0.5"
        />
        <path
          className="grass-blade grass-right-4"
          d="M 640 950 C 710 800, 750 650, 740 500 C 720 650, 680 800, 620 950 Z"
          fill="url(#grassGrad)"
          stroke="#22c55e"
          strokeWidth="0.5"
        />
        <path
          className="grass-blade grass-right-5"
          d="M 660 950 C 720 880, 760 780, 750 650 C 730 780, 700 880, 640 950 Z"
          fill="url(#grassGrad)"
          stroke="#22c55e"
          strokeWidth="0.5"
        />
      </g>

      {/* ================= 2. LAYERED FOLIAGE BASE ================= */}
      <g className="foliage-layer">
        {/* Left Foliage Branches (overlaying, sweeping left/down) */}
        <g className="foliage-group foliage-left-group-1">
          <path
            className="foliage-branch"
            d="M 390 900 Q 300 880, 200 780"
            stroke="url(#foliageGradLeft)"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          {/* Overlapping Rounded leaflets */}
          <ellipse className="foliage-leaf" cx="355" cy="875" rx="18" ry="11" transform="rotate(-40 355 875)" fill="url(#leafGradLeft)" stroke="#00f0ff" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="365" cy="895" rx="18" ry="11" transform="rotate(20 365 895)" fill="url(#leafGradLeft)" stroke="#00f0ff" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="320" cy="855" rx="18" ry="11" transform="rotate(-50 320 855)" fill="url(#leafGradLeft)" stroke="#00f0ff" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="335" cy="880" rx="18" ry="11" transform="rotate(10 335 880)" fill="url(#leafGradLeft)" stroke="#00f0ff" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="290" cy="835" rx="18" ry="11" transform="rotate(-60 290 835)" fill="url(#leafGradLeft)" stroke="#00f0ff" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="305" cy="860" rx="18" ry="11" transform="rotate(0 305 860)" fill="url(#leafGradLeft)" stroke="#00f0ff" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="260" cy="815" rx="18" ry="11" transform="rotate(-70 260 815)" fill="url(#leafGradLeft)" stroke="#00f0ff" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="275" cy="840" rx="18" ry="11" transform="rotate(-10 275 840)" fill="url(#leafGradLeft)" stroke="#00f0ff" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="230" cy="795" rx="16" ry="10" transform="rotate(-80 230 795)" fill="url(#leafGradLeft)" stroke="#00f0ff" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="245" cy="820" rx="16" ry="10" transform="rotate(-20 245 820)" fill="url(#leafGradLeft)" stroke="#00f0ff" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="200" cy="775" rx="14" ry="9" transform="rotate(-90 200 775)" fill="url(#leafGradLeft)" stroke="#00f0ff" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="215" cy="800" rx="14" ry="9" transform="rotate(-30 215 800)" fill="url(#leafGradLeft)" stroke="#00f0ff" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="180" cy="770" rx="15" ry="10" transform="rotate(-110 180 770)" fill="url(#leafGradLeft)" stroke="#00f0ff" strokeWidth="1.2" opacity="0.8" />
        </g>

        <g className="foliage-group foliage-left-group-2">
          <path
            className="foliage-branch"
            d="M 380 920 Q 280 880, 230 840"
            stroke="url(#foliageGradLeft)"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          <ellipse className="foliage-leaf" cx="345" cy="895" rx="16" ry="10" transform="rotate(-40 345 895)" fill="url(#leafGradLeft)" stroke="#00f0ff" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="355" cy="915" rx="16" ry="10" transform="rotate(20 355 915)" fill="url(#leafGradLeft)" stroke="#00f0ff" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="300" cy="875" rx="16" ry="10" transform="rotate(-50 300 875)" fill="url(#leafGradLeft)" stroke="#00f0ff" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="315" cy="900" rx="16" ry="10" transform="rotate(10 315 900)" fill="url(#leafGradLeft)" stroke="#00f0ff" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="260" cy="855" rx="14" ry="9" transform="rotate(-60 260 855)" fill="url(#leafGradLeft)" stroke="#00f0ff" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="275" cy="880" rx="14" ry="9" transform="rotate(0 275 880)" fill="url(#leafGradLeft)" stroke="#00f0ff" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="220" cy="835" rx="14" ry="9" transform="rotate(-80 220 835)" fill="url(#leafGradLeft)" stroke="#00f0ff" strokeWidth="1.2" opacity="0.8" />
        </g>

        {/* Right Foliage Branches (overlaying, sweeping right/down) */}
        <g className="foliage-group foliage-right-group-1">
          <path
            className="foliage-branch"
            d="M 410 900 Q 500 880, 600 780"
            stroke="url(#foliageGradRight)"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <ellipse className="foliage-leaf" cx="445" cy="875" rx="18" ry="11" transform="rotate(40 445 875)" fill="url(#leafGradRight)" stroke="#ec4899" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="435" cy="895" rx="18" ry="11" transform="rotate(-20 435 895)" fill="url(#leafGradRight)" stroke="#ec4899" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="480" cy="855" rx="18" ry="11" transform="rotate(50 480 855)" fill="url(#leafGradRight)" stroke="#ec4899" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="465" cy="880" rx="18" ry="11" transform="rotate(-10 465 880)" fill="url(#leafGradRight)" stroke="#ec4899" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="510" cy="835" rx="18" ry="11" transform="rotate(60 510 835)" fill="url(#leafGradRight)" stroke="#ec4899" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="495" cy="860" rx="18" ry="11" transform="rotate(0 495 860)" fill="url(#leafGradRight)" stroke="#ec4899" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="540" cy="815" rx="18" ry="11" transform="rotate(70 540 815)" fill="url(#leafGradRight)" stroke="#ec4899" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="525" cy="840" rx="18" ry="11" transform="rotate(10 525 840)" fill="url(#leafGradRight)" stroke="#ec4899" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="570" cy="795" rx="16" ry="10" transform="rotate(80 570 795)" fill="url(#leafGradRight)" stroke="#ec4899" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="555" cy="820" rx="16" ry="10" transform="rotate(20 555 820)" fill="url(#leafGradRight)" stroke="#ec4899" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="600" cy="775" rx="14" ry="9" transform="rotate(90 600 775)" fill="url(#leafGradRight)" stroke="#ec4899" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="585" cy="800" rx="14" ry="9" transform="rotate(30 585 800)" fill="url(#leafGradRight)" stroke="#ec4899" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="620" cy="770" rx="15" ry="10" transform="rotate(110 620 770)" fill="url(#leafGradRight)" stroke="#ec4899" strokeWidth="1.2" opacity="0.8" />
        </g>

        <g className="foliage-group foliage-right-group-2">
          <path
            className="foliage-branch"
            d="M 420 920 Q 520 880, 570 840"
            stroke="url(#foliageGradRight)"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          <ellipse className="foliage-leaf" cx="455" cy="895" rx="16" ry="10" transform="rotate(40 455 895)" fill="url(#leafGradRight)" stroke="#ec4899" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="445" cy="915" rx="16" ry="10" transform="rotate(-20 445 915)" fill="url(#leafGradRight)" stroke="#ec4899" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="500" cy="875" rx="16" ry="10" transform="rotate(50 500 875)" fill="url(#leafGradRight)" stroke="#ec4899" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="485" cy="900" rx="16" ry="10" transform="rotate(-10 485 900)" fill="url(#leafGradRight)" stroke="#ec4899" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="540" cy="855" rx="14" ry="9" transform="rotate(60 540 855)" fill="url(#leafGradRight)" stroke="#ec4899" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="525" cy="880" rx="14" ry="9" transform="rotate(0 525 880)" fill="url(#leafGradRight)" stroke="#ec4899" strokeWidth="1.2" opacity="0.8" />
          <ellipse className="foliage-leaf" cx="580" cy="835" rx="14" ry="9" transform="rotate(80 580 835)" fill="url(#leafGradRight)" stroke="#ec4899" strokeWidth="1.2" opacity="0.8" />
        </g>

        {/* Dense Central Grass Clumps (Curved, Lush, Symmetrical) */}
        <path
          className="grass-blade grass-center-1"
          d="M 320 950 C 290 910, 270 870, 260 820 C 275 870, 305 910, 335 950 Z"
          fill="url(#grassGrad)"
          stroke="#22c55e"
          strokeWidth="0.5"
        />
        <path
          className="grass-blade grass-center-2"
          d="M 350 950 C 310 900, 290 850, 280 790 C 300 850, 335 900, 365 950 Z"
          fill="url(#grassGrad)"
          stroke="#22c55e"
          strokeWidth="0.5"
        />
        <path
          className="grass-blade grass-center-3"
          d="M 380 950 C 340 890, 310 830, 300 760 C 320 830, 360 890, 395 950 Z"
          fill="url(#grassGrad)"
          stroke="#22c55e"
          strokeWidth="0.5"
        />
        <path
          className="grass-blade grass-center-4"
          d="M 300 950 C 270 915, 250 880, 240 840 C 255 880, 285 915, 315 950 Z"
          fill="url(#grassGrad)"
          stroke="#22c55e"
          strokeWidth="0.5"
        />

        <path
          className="grass-blade grass-center-5"
          d="M 480 950 C 510 910, 530 870, 540 820 C 525 870, 495 910, 465 950 Z"
          fill="url(#grassGrad)"
          stroke="#22c55e"
          strokeWidth="0.5"
        />
        <path
          className="grass-blade grass-center-6"
          d="M 450 950 C 490 900, 510 850, 520 790 C 500 850, 465 900, 435 950 Z"
          fill="url(#grassGrad)"
          stroke="#22c55e"
          strokeWidth="0.5"
        />
        <path
          className="grass-blade grass-center-7"
          d="M 420 950 C 460 890, 490 830, 500 760 C 480 830, 440 890, 405 950 Z"
          fill="url(#grassGrad)"
          stroke="#22c55e"
          strokeWidth="0.5"
        />
        <path
          className="grass-blade grass-center-8"
          d="M 500 950 C 530 915, 550 880, 560 840 C 545 880, 515 915, 485 950 Z"
          fill="url(#grassGrad)"
          stroke="#22c55e"
          strokeWidth="0.5"
        />

        <path
          className="grass-blade grass-center-9"
          d="M 370 950 C 390 900, 410 850, 420 790 C 400 850, 380 900, 385 950 Z"
          fill="url(#grassGrad)"
          stroke="#22c55e"
          strokeWidth="0.5"
        />
        <path
          className="grass-blade grass-center-10"
          d="M 430 950 C 410 900, 390 850, 380 790 C 400 850, 420 900, 415 950 Z"
          fill="url(#grassGrad)"
          stroke="#22c55e"
          strokeWidth="0.5"
        />
        <path
          className="grass-blade grass-center-11"
          d="M 390 950 C 375 920, 365 890, 360 850 C 370 890, 385 920, 400 950 Z"
          fill="url(#grassGrad)"
          stroke="#22c55e"
          strokeWidth="0.5"
        />
        <path
          className="grass-blade grass-center-12"
          d="M 410 950 C 425 920, 435 890, 440 850 C 430 890, 415 920, 400 950 Z"
          fill="url(#grassGrad)"
          stroke="#22c55e"
          strokeWidth="0.5"
        />
      </g>

      {/* ================= 3. CURVED STEMS ================= */}
      <g className="stems-layer">
        {/* Far Left Curved Stem */}
        <path
          className="stem stem-far-left"
          d="M 400 900 Q 250 720, 180 520"
          stroke="url(#stemGradLeft)"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
          filter="url(#neon-glow-soft)"
        />

        {/* Mid Left Curved Stem */}
        <path
          className="stem stem-mid-left"
          d="M 400 900 Q 320 660, 280 410"
          stroke="url(#stemGradLeft)"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
          filter="url(#neon-glow-soft)"
        />

        {/* Center Vertical Stem */}
        <path
          className="stem stem-center"
          d="M 400 900 Q 390 600, 400 300"
          stroke="url(#stemGradCenter)"
          strokeWidth="9"
          strokeLinecap="round"
          fill="none"
          filter="url(#neon-glow-soft)"
        />

        {/* Mid Right Curved Stem */}
        <path
          className="stem stem-mid-right"
          d="M 400 900 Q 470 660, 520 390"
          stroke="url(#stemGradRight)"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
          filter="url(#neon-glow-soft)"
        />

        {/* Far Right Curved Stem */}
        <path
          className="stem stem-far-right"
          d="M 400 900 Q 550 720, 620 490"
          stroke="url(#stemGradRight)"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
          filter="url(#neon-glow-soft)"
        />
      </g>

      {/* ================= 4. STEM LEAVES (REMOVED) ================= */}
      <g className="leaves-layer" />

      {/* ================= 5. FLOWER HEADS (5 LILIES) ================= */}
      {/* 5A. FAR LEFT FLOWER HEAD (at 180, 520) */}
      <g className="flower-head-group flower-far-left" style={{ transformOrigin: '180px 520px' }}>
        <g transform="translate(180, 520) rotate(-25) scale(0.8)">
          {renderLilyFlower()}
        </g>
      </g>

      {/* 5B. MID LEFT FLOWER HEAD (at 280, 410) */}
      <g className="flower-head-group flower-mid-left" style={{ transformOrigin: '280px 410px' }}>
        <g transform="translate(280, 410) rotate(-15) scale(0.9)">
          {renderLilyFlower()}
        </g>
      </g>

      {/* 5C. CENTER FLOWER HEAD (at 400, 300) */}
      <g className="flower-head-group flower-center" style={{ transformOrigin: '400px 300px' }}>
        <g transform="translate(400, 300) scale(1.05)">
          {renderLilyFlower()}
        </g>
      </g>

      {/* 5D. MID RIGHT FLOWER HEAD (at 520, 390) */}
      <g className="flower-head-group flower-mid-right" style={{ transformOrigin: '520px 390px' }}>
        <g transform="translate(520, 390) rotate(15) scale(0.9)">
          {renderLilyFlower()}
        </g>
      </g>

      {/* 5E. FAR RIGHT FLOWER HEAD (at 620, 490) */}
      <g className="flower-head-group flower-far-right" style={{ transformOrigin: '620px 490px' }}>
        <g transform="translate(620, 490) rotate(25) scale(0.8)">
          {renderLilyFlower()}
        </g>
      </g>
    </svg>
  );
});

FlowerSVG.displayName = 'FlowerSVG';

export default FlowerSVG;
