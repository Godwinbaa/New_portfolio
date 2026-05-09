import React, { useRef, useEffect } from 'react';

export const ParticlesSphere = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const particleCount = 120;
    const radius = 280;
    const maxConnectionDistSq = 100 * 100; // Use squared distance for perf
    
    // Rotation state
    let rotX = 0;
    let rotY = 0;

    class Particle {
      x: number = 0;
      y: number = 0;
      z: number = 0;
      size: number;
      phi: number;
      theta: number;
      speed: number;
      color: string;

      constructor() {
        this.size = Math.random() * 1.5 + 0.5;
        this.phi = Math.random() * Math.PI * 2;
        this.theta = Math.random() * Math.PI;
        this.speed = 0.001 + Math.random() * 0.002;
        this.color = Math.random() > 0.8 ? '#f97316' : '#888888';
      }

      update(rx: number, ry: number) {
        this.phi += this.speed;
        
        const x = radius * Math.sin(this.theta) * Math.cos(this.phi);
        const y = radius * Math.sin(this.theta) * Math.sin(this.phi);
        const z = radius * Math.cos(this.theta);

        const x1 = x * Math.cos(ry) - z * Math.sin(ry);
        const z1 = x * Math.sin(ry) + z * Math.cos(ry);
        const y2 = y * Math.cos(rx) - z1 * Math.sin(rx);
        const z2 = y * Math.sin(rx) + z1 * Math.cos(rx);

        this.x = x1;
        this.y = y2;
        this.z = z2;
      }

      draw(ctx: CanvasRenderingContext2D, centerX: number, centerY: number, particles: Particle[], index: number) {
        const perspective = 800;
        const projectScale = perspective / (perspective + this.z);
        const finalX = centerX + this.x * projectScale;
        const finalY = centerY + this.y * projectScale;
        const opacity = (this.z + radius) / (radius * 2) * 0.6 + 0.2;
        
        ctx.lineWidth = 0.8;
        // Only check particles that haven't been processed yet to halve the checks
        for (let i = index + 1; i < particles.length; i++) {
          const other = particles[i];
          const dx = this.x - other.x;
          const dy = this.y - other.y;
          const dz = this.z - other.z;
          const distSq = dx * dx + dy * dy + dz * dz;

          if (distSq < maxConnectionDistSq) {
            const lineScale = perspective / (perspective + (this.z + other.z) / 2);
            const lineOpacity = (1 - distSq / maxConnectionDistSq) * 0.3 * opacity;
            ctx.beginPath();
            ctx.moveTo(finalX, finalY);
            ctx.lineTo(centerX + other.x * lineScale, centerY + other.y * lineScale);
            ctx.strokeStyle = `rgba(140, 140, 150, ${lineOpacity})`;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(finalX, finalY, this.size * projectScale * 2, 0, Math.PI * 2);
        ctx.fillStyle = this.color === '#f97316' 
          ? `rgba(249, 115, 22, ${opacity})` 
          : `rgba(100, 100, 110, ${opacity})`; 
        ctx.fill();

        if (this.color === '#f97316' && this.z > 0) {
            ctx.shadowBlur = 10;
            ctx.shadowColor = 'rgba(249, 115, 22, 0.4)';
        } else {
            ctx.shadowBlur = 0;
        }
      }
    }

    const init = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) - 0.5;
      mouse.current.y = (e.clientY / window.innerHeight) - 0.5;
    };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      // Smoothly interpolate rotation target based on mouse
      rotY += (mouse.current.x * 0.5 - rotY) * 0.05;
      rotX += (mouse.current.y * 0.5 - rotX) * 0.05;

      particles.sort((a, b) => b.z - a.z);

      particles.forEach((p, index) => {
        p.update(rotX, rotY);
        p.draw(ctx, centerX, centerY, particles, index);
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    resize();
    init();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 z-1 pointer-events-none opacity-100"
    />
  );
};
