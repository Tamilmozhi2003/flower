import React, { useEffect, useRef } from 'react';

const Particles = ({ layer = 'back', count = 50 }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];

    const resizeCanvas = () => {
      canvas.width = canvas.parentElement.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement.clientHeight || window.innerHeight;
      initParticles();
    };

    const colors = [
      'rgba(255, 255, 255, ', // White
      'rgba(0, 240, 255, ',   // Cyan
      'rgba(0, 150, 255, ',   // Sky Blue
      'rgba(147, 51, 234, ',  // Purple (matching lily glow)
    ];

    class Particle {
      constructor() {
        this.reset(true);
      }

      reset(init = false) {
        this.x = Math.random() * canvas.width;
        // If initializing, scatter randomly vertically. Otherwise, spawn below viewport.
        this.y = init ? Math.random() * canvas.height : canvas.height + Math.random() * 20 + 5;
        this.size = Math.random() * 6 + 2; // 2px to 8px
        this.speedY = -(Math.random() * 0.5 + 0.2); // upward slow drift
        this.speedX = (Math.random() - 0.5) * 0.3; // subtle horizontal drift
        this.baseColor = colors[Math.floor(Math.random() * colors.length)];
        
        // Continuous fade in and out properties
        this.alpha = init ? Math.random() : 0;
        this.fadeSpeed = Math.random() * 0.005 + 0.002;
        this.fadeDirection = Math.random() > 0.5 ? 1 : -1;
        
        // Amplitude and frequency for organic horizontal wave motion
        this.waveFreq = Math.random() * 0.02 + 0.005;
        this.waveAmp = Math.random() * 0.8 + 0.2;
        this.time = Math.random() * 100;
      }

      update() {
        this.y += this.speedY;
        // Sway horizontally in a sine wave to look organic
        this.time += this.waveFreq;
        this.x += this.speedX + Math.sin(this.time) * this.waveAmp * 0.15;

        // Fade in and out
        this.alpha += this.fadeSpeed * this.fadeDirection;
        if (this.alpha >= 0.8) {
          this.alpha = 0.8;
          this.fadeDirection = -1;
        } else if (this.alpha <= 0.05) {
          this.alpha = 0.05;
          this.fadeDirection = 1;
        }

        // Reset particle if it leaves the top of the canvas
        if (this.y < -20 || this.x < -20 || this.x > canvas.width + 20) {
          this.reset(false);
        }
      }

      draw() {
        // Glowing core
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size / 2, 0, Math.PI * 2);
        ctx.fillStyle = this.baseColor + this.alpha + ')';
        ctx.fill();

        // Glowing outer soft halo (double size, half alpha)
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.baseColor + (this.alpha * 0.3) + ')';
        ctx.fill();
      }
    }

    const initParticles = () => {
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push(new Particle());
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.update();
        p.draw();
      }
      
      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [count, layer]);

  const style = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: layer === 'back' ? 1 : 10, // Back is behind the flower, Front is in front
  };

  return <canvas ref={canvasRef} style={style} className={`particles particles-${layer}`} />;
};

export default React.memo(Particles);
