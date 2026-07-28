// Home.jsx - Production-Ready React Component for Interactive Room
import React, { useState } from 'react';
import './Home.css';

// 1. Panda Character SVG Head Component
const PandaHeadSVG = ({ className }) => (
  <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Ears */}
    <circle cx="26" cy="28" r="17" fill="#1C1C1E" />
    <circle cx="26" cy="28" r="10" fill="#111112" />
    <circle cx="94" cy="28" r="17" fill="#1C1C1E" />
    <circle cx="94" cy="28" r="10" fill="#111112" />
    
    {/* Face Contour */}
    <ellipse cx="60" cy="65" rx="48" ry="43" fill="#F9F9F9" stroke="#E2E2E2" strokeWidth="2" />
    
    {/* Angled Eye Patches */}
    <ellipse cx="42" cy="61" rx="13" ry="9" transform="rotate(22 42 61)" fill="#1C1C1E" />
    <ellipse cx="78" cy="61" rx="13" ry="9" transform="rotate(-22 78 61)" fill="#1C1C1E" />
    
    {/* White Pupils with Shine */}
    <circle cx="44" cy="60" r="3.5" fill="#FFFFFF" />
    <circle cx="45.5" cy="58.5" r="1.2" fill="#FFFFFF" opacity="0.9" />
    
    <circle cx="76" cy="60" r="3.5" fill="#FFFFFF" />
    <circle cx="74.5" cy="58.5" r="1.2" fill="#FFFFFF" opacity="0.9" />
    
    {/* Snout and Nose */}
    <ellipse cx="60" cy="78" rx="14" ry="9" fill="#EAEAEA" />
    <polygon points="56,73 64,73 60,77" fill="#1C1C1E" />
    <path d="M54 78.5 C 57 82, 63 82, 66 78.5" stroke="#1C1C1E" strokeWidth="1.8" strokeLinecap="round" fill="none" />
  </svg>
);

// 2. Panda Paw SVG Component (Extends horizontally from left to right)
const PandaHandSVG = ({ className }) => (
  <svg className={className} viewBox="0 0 150 60" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Long reaching arm */}
    <path d="M0 32 Q 40 18 115 22 C 128 23, 142 28, 142 38 C 142 47, 128 48, 115 46 Q 40 42 0 32" fill="#3A3A3C" />
    
    {/* Soft Paw Pads */}
    <ellipse cx="122" cy="35" rx="8" ry="6" fill="#F0A5A5" />
    <circle cx="110" cy="24" r="3" fill="#F0A5A5" />
    <circle cx="120" cy="20" r="3.5" fill="#F0A5A5" />
    <circle cx="130" cy="22" r="3.5" fill="#F0A5A5" />
    <circle cx="136" cy="30" r="3" fill="#F0A5A5" />
  </svg>
);

// 3. Teddy Character SVG Head Component
const TeddyHeadSVG = ({ className }) => (
  <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Ears */}
    <circle cx="26" cy="28" r="17" fill="#A0522D" />
    <circle cx="26" cy="28" r="9" fill="#D2B48C" />
    
    <circle cx="94" cy="28" r="17" fill="#A0522D" />
    <circle cx="94" cy="28" r="9" fill="#D2B48C" />
    
    {/* Head Contour */}
    <ellipse cx="60" cy="65" rx="48" ry="43" fill="#B87333" stroke="#8B4513" strokeWidth="2" />
    
    {/* Friendly button eyes */}
    <circle cx="42" cy="58" r="5.5" fill="#1C1C1E" />
    <circle cx="44" cy="56" r="1.8" fill="#FFFFFF" />
    
    <circle cx="78" cy="58" r="5.5" fill="#1C1C1E" />
    <circle cx="76" cy="56" r="1.8" fill="#FFFFFF" />
    
    {/* Cream Snout and Dark Nose */}
    <ellipse cx="60" cy="77" rx="15" ry="10" fill="#F5DEB3" />
    <polygon points="55,72 65,72 60,76" fill="#4A2E1B" />
    <path d="M53 77.5 C 56 81.5, 64 81.5, 67 77.5" stroke="#4A2E1B" strokeWidth="1.8" strokeLinecap="round" fill="none" />
  </svg>
);

// 4. Teddy Paw SVG Component (Extends horizontally from right to left)
const TeddyHandSVG = ({ className }) => (
  <svg className={className} viewBox="0 0 150 60" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Long reaching arm */}
    <path d="M150 32 Q 110 18 35 22 C 22 23, 8 28, 8 38 C 8 47, 22 48, 35 46 Q 110 42 150 32" fill="#A0522D" />
    
    {/* Soft Paw Pads */}
    <ellipse cx="28" cy="35" rx="8" ry="6" fill="#D2B48C" />
    <circle cx="40" cy="24" r="3" fill="#D2B48C" />
    <circle cx="30" cy="20" r="3.5" fill="#D2B48C" />
    <circle cx="20" cy="22" r="3.5" fill="#D2B48C" />
    <circle cx="14" cy="30" r="3" fill="#D2B48C" />
  </svg>
);

export default function Home() {
  const [isLightOn, setIsLightOn] = useState(true);
  const [animatingDoor, setAnimatingDoor] = useState(null); // 'left' | 'right' | null
  const [isLocked, setIsLocked] = useState(false);

  // Handles clicking the central light switch
  const handleSwitchClick = () => {
    if (isLocked) return;
    // Automatically trigger the correct door's animation based on the light state
    if (isLightOn) {
      handleDoorClick('left');  // Panda turns light off
    } else {
      handleDoorClick('right'); // Teddy turns light on
    }
  };

  // Handles clicking either door container
  const handleDoorClick = (door) => {
    if (isLocked) return;

    // Enforce logical transitions:
    // Panda (left) only turns light OFF, Teddy (right) only turns light ON
    if (door === 'left' && !isLightOn) return;
    if (door === 'right' && isLightOn) return;
    
    setIsLocked(true);
    setAnimatingDoor(door);

    // Toggles the light state exactly at 1.0s, syncing with the paw hitting the pull cord
    setTimeout(() => {
      setIsLightOn((prev) => !prev);
    }, 1000);

    // Resets anim state & resets lock after 3.8s sequence finishes
    setTimeout(() => {
      setAnimatingDoor(null);
      setIsLocked(false);
    }, 3800);
  };

  return (
    <div className={`room-container ${isLightOn ? 'light-on' : 'light-off'}`}>
      
      {/* Wall & Header Section */}
      <div className="room-wall">
      </div>

      {/* Decorative Floor Baseboard Trim */}
      <div className="room-trim"></div>

      {/* Floor Section */}
      <div className="room-floor"></div>

      {/* Hanging Light Switch Assembly */}
      <div 
        className={`light-switch-assembly ${
          animatingDoor === 'left' ? 'swing-right' : animatingDoor === 'right' ? 'swing-left' : ''
        }`}
        onClick={handleSwitchClick}
      >
        <div className="light-wire"></div>
        <svg className="light-bulb-svg" viewBox="0 0 40 40">
          <defs>
            <linearGradient id="brassGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#9A7B33" />
              <stop offset="30%" stopColor="#F3D58E" />
              <stop offset="70%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#8A6F27" />
            </linearGradient>
          </defs>
          <rect x="18" y="0" width="4" height="6" fill="#444" />
          <rect x="13" y="6" width="14" height="5" fill="url(#brassGrad)" rx="1" />
          <path className="light-shade" d="M6 27 C6 17, 12 11, 20 11 C28 11, 34 17, 34 27 Z" fill="#2C2C2E" stroke="#1C1C1E" strokeWidth="1" />
          <path d="M6 27 Q 20 29, 34 27" stroke="url(#brassGrad)" strokeWidth="1.5" fill="none" />
          <ellipse cx="20" cy="27" rx="13.5" ry="3.5" className="light-lens" fill="#444" />
        </svg>
        <div className="pull-cord">
          <div className="pull-cord-bead"></div>
        </div>
      </div>

      {/* Large Glowing Ambient Aura */}
      <div className="light-aura"></div>

      {/* Volumetric Light Cone */}
      <div className="light-cone"></div>

      {/* Dual Doors Area */}
      <div className="doors-wrapper">
        
        {/* LEFT DOOR - PANDA */}
        <div 
          className={`door-container left-door ${animatingDoor === 'left' ? 'animating' : ''} ${isLightOn ? 'active' : ''}`}
          onClick={() => handleDoorClick('left')}
        >
          {/* Outer Door Frame */}
          <div className="door-frame"></div>
          
          {/* Black interior layer */}
          <div className="dark-interior">
            {/* Panda Head & Reaching Hand */}
            <PandaHeadSVG className="character-head-wrapper" />
            <PandaHandSVG className="character-hand-wrapper" />
          </div>

          {/* Door panel itself */}
          <div className="door-panel">
            <div className="door-details">
              <div className="door-inset-panel"></div>
              <div className="door-inset-panel"></div>
            </div>
            <div className="door-knob"></div>
          </div>
        </div>

        {/* RIGHT DOOR - TEDDY */}
        <div 
          className={`door-container right-door ${animatingDoor === 'right' ? 'animating' : ''} ${!isLightOn ? 'active' : ''}`}
          onClick={() => handleDoorClick('right')}
        >
          {/* Outer Door Frame */}
          <div className="door-frame"></div>

          {/* Black interior layer */}
          <div className="dark-interior">
            {/* Teddy Head & Reaching Hand */}
            <TeddyHeadSVG className="character-head-wrapper" />
            <TeddyHandSVG className="character-hand-wrapper" />
          </div>

          {/* Door panel itself */}
          <div className="door-panel">
            <div className="door-details">
              <div className="door-inset-panel"></div>
              <div className="door-inset-panel"></div>
            </div>
            <div className="door-knob"></div>
          </div>
        </div>

      </div>

    </div>
  );
}
