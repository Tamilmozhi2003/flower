import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import Particles from './Particles';
import FlowerSVG from './FlowerSVG';
import './FlowerScene.css';

const FlowerScene = () => {
  const containerRef = useRef(null);
  const svgRef = useRef(null);
  const timelineRef = useRef(null);

  // Interactive configurations
  const [glowIntensity, setGlowIntensity] = useState(5.5);
  const [bloomTrigger, setBloomTrigger] = useState(0);

  const triggerRebloom = () => {
    setBloomTrigger((prev) => prev + 1);
  };

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;

    // A GSAP selector scoped to our container
    const q = gsap.utils.selector(containerRef);

    // Stop and kill any running animations to avoid clashes and memory leaks
    if (timelineRef.current) {
      timelineRef.current.kill();
    }
    gsap.killTweensOf(q('.stem'));
    gsap.killTweensOf(q('.grass-blade'));
    gsap.killTweensOf(q('.foliage-branch'));
    gsap.killTweensOf(q('.foliage-leaf'));
    gsap.killTweensOf(q('.leaf'));
    gsap.killTweensOf(q('.flower-head-group'));
    gsap.killTweensOf(q('.petal'));
    gsap.killTweensOf(q('.center'));
    gsap.killTweensOf(q('.center-stamen'));
    gsap.killTweensOf(q('.scene-camera'));

    // --- MEASURE SVG ELEMENTS FOR DRAW-IN EFFECTS ---
    const stems = q('.stem');
    stems.forEach((stem) => {
      const len = typeof stem.getTotalLength === 'function' ? stem.getTotalLength() : 800;
      gsap.set(stem, {
        strokeDasharray: len,
        strokeDashoffset: len,
        opacity: 1,
      });
    });

    const foliageBranches = q('.foliage-branch');
    foliageBranches.forEach((branch) => {
      const len = typeof branch.getTotalLength === 'function' ? branch.getTotalLength() : 500;
      gsap.set(branch, {
        strokeDasharray: len,
        strokeDashoffset: len,
        opacity: 1,
      });
    });

    // --- INITIAL STATES ---
    // Hide grass blades using scaleY growing from bottom
    gsap.set(q('.grass-blade'), {
      scaleY: 0,
      opacity: 0,
      transformOrigin: 'bottom center',
    });

    // Hide foliage leaves and stem leaves
    gsap.set(q('.foliage-leaf'), { scale: 0, opacity: 0, transformOrigin: 'center center' });
    gsap.set(q('.leaf'), { scale: 0, opacity: 0 });

    // Hide flower groups initially
    gsap.set(q('.flower-head-group'), {
      scale: 0.15,
      opacity: 0,
    });

    // Hide individual petals and centers
    gsap.set(q('.petal'), { scale: 0.1, opacity: 0, rotation: -20 });
    gsap.set(q('.center'), { scale: 0, opacity: 0 });
    gsap.set(q('.center-stamen'), { scale: 0, opacity: 0 });

    // --- CREATE TIMELINE ---
    const tl = gsap.timeline({
      defaults: { ease: 'power2.out' },
    });
    timelineRef.current = tl;

    // 1. Grass blades grow up from the base
    tl.to(q('.grass-blade'), {
      scaleY: 1,
      opacity: 1,
      duration: 1.8,
      stagger: 0.05,
      ease: 'power3.out',
    });

    // 2. Base foliage branches draw in
    tl.to(q('.foliage-branch'), {
      strokeDashoffset: 0,
      duration: 1.6,
      stagger: 0.15,
      ease: 'sine.out',
    }, '-=1.8');

    // 3. Foliage leaves pop out
    tl.to(q('.foliage-leaf'), {
      scale: 1,
      opacity: 0.9,
      duration: 1.0,
      stagger: 0.018,
      ease: 'back.out(1.5)',
    }, '-=1.2');

    // 4. Three main stems grow upward
    tl.to(q('.stem'), {
      strokeDashoffset: 0,
      duration: 2.0,
      stagger: 0.25,
      ease: 'power3.out',
    }, '-=1.5');

    // 5. Stem leaves grow
    tl.to(q('.leaf'), {
      scale: 1,
      opacity: 0.85,
      duration: 1.2,
      stagger: 0.08,
      ease: 'back.out(1.4)',
    }, '-=1.5');

    // 6. Flower buds emerge at stem ends
    tl.to(q('.flower-head-group'), {
      scale: 1,
      opacity: 1,
      duration: 1.2,
      stagger: 0.2,
      ease: 'back.out(1.2)',
    }, '-=0.8');

    // 7. Individual petals bloom open
    tl.to(q('.petal'), {
      scale: 1,
      opacity: 1,
      rotation: 0,
      duration: 1.4,
      stagger: 0.06,
      ease: 'power3.out',
    }, '-=0.6');

    // 8. Flower centers (stamens/pistil) reveal
    tl.to(q('.center, .center-stamen'), {
      scale: 1,
      opacity: 1,
      duration: 1.0,
      stagger: 0.05,
      ease: 'back.out(1.6)',
    }, '-=0.8');

    // 9. Neon pulse ring from flower centers
    tl.to(q('.glow-pulse-ring'), {
      attr: { r: 160 },
      opacity: 0.65,
      duration: 0.45,
      stagger: 0.15,
      ease: 'power1.out',
    }, '-=0.4')
      .to(q('.glow-pulse-ring'), {
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power2.out',
      });

    // 10. Secondary loops (wind sway, micro-motion, and camera drift)
    tl.add(() => {
      // Stems swaying at different frequencies
      gsap.to(q('.stem-left'), {
        rotation: -1.5,
        transformOrigin: '400px 900px',
        duration: 5.5,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });
      gsap.to(q('.stem-right'), {
        rotation: 1.5,
        transformOrigin: '400px 900px',
        duration: 6,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });
      gsap.to(q('.stem-center'), {
        rotation: 0.8,
        transformOrigin: '400px 900px',
        duration: 7,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });

      // Flower heads swaying in the wind
      gsap.to(q('.flower-left'), {
        rotation: -2.5,
        x: -5,
        y: 2,
        duration: 5.2,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });
      gsap.to(q('.flower-right'), {
        rotation: 2.5,
        x: 5,
        y: 2,
        duration: 5.8,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });
      gsap.to(q('.flower-center'), {
        rotation: 1.2,
        x: 0,
        y: -3,
        duration: 6.2,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });

      // Subtle breathing of grass blades
      gsap.to(q('.grass-left-1, .grass-right-1'), {
        skewX: 1,
        duration: 8,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });

      // Petal dynamic micro-undulations
      gsap.to(q('.petal'), {
        scale: '+=0.02',
        duration: 3,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        stagger: {
          each: 0.12,
          yoyo: true,
          repeat: -1,
        },
      });

      // Camera breathing loop
      gsap.to(q('.scene-camera'), {
        scale: 1.03,
        y: -12,
        x: 3,
        duration: 11,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });
    });

    return () => {
      if (timelineRef.current) {
        timelineRef.current.kill();
      }
    };
  }, [bloomTrigger]);

  return (
    <div ref={containerRef} className="flower-scene-container">
      {/* 1. Vignette shadow */}
      <div className="vignette" />

      {/* 2. Soft background magical glow */}
      <div className="radial-glow-bg" />

      {/* 3. Background particles layer */}
      <Particles layer="back" count={65} />

      {/* 4. Scene camera carrying the botanical design */}
      <div className="scene-camera">
        <div className="flower-svg-wrapper">
          <FlowerSVG ref={svgRef} flowerType="lily" glowIntensity={glowIntensity} />
        </div>
      </div>

      {/* 5. Foreground particles layer */}
      <Particles layer="front" count={30} />

    </div>
  );
};

export default FlowerScene;
