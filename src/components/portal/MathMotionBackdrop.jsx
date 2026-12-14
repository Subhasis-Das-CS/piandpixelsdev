import React, { useEffect, useRef } from 'react';

const SYMBOLS = ['π', 'Σ', '∫', '∞', 'Δ', 'λ', '√', 'O(n)', 'A⊕B', '2ⁿ', '01', '{}', '≠', '∈'];

const MathMotionBackdrop = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: -9999, y: -9999 };
    const isMobile = width < 640;

    // 1. Drifting Mathematical Symbols
    const symbolCount = isMobile ? 16 : 30;
    const symbols = Array.from({ length: symbolCount }, () => ({
      text: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -(0.18 + Math.random() * 0.35),
      size: 13 + Math.random() * 14,
      opacity: 0.1 + Math.random() * 0.18,
      phase: Math.random() * Math.PI * 2,
    }));

    // 2. Connected Pixel / Graph Nodes
    const nodeCount = isMobile ? 22 : 42;
    const nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: 1.8 + Math.random() * 1.8,
    }));

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    let t = 0;

    const render = () => {
      t += 0.012;
      ctx.clearRect(0, 0, width, height);

      // Subtle Blueprint Grid
      const gridSize = 56;
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.06)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x < width; x += gridSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Dual Live Oscillating Sine & Cosine Waves
      const drawWave = (amp, freq, speed, yOffset, color, dash = []) => {
        ctx.save();
        ctx.setLineDash(dash);
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let x = 0; x <= width; x += 8) {
          const y =
            height * yOffset +
            Math.sin(x * freq + t * speed) * amp +
            Math.cos(x * freq * 0.5 - t * speed * 0.6) * (amp * 0.35);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.restore();
      };

      drawWave(36, 0.0045, 1.3, 0.28, 'rgba(56, 189, 248, 0.22)');
      drawWave(28, 0.006, -1.0, 0.74, 'rgba(96, 165, 250, 0.18)', [6, 6]);

      // Orbiting Geometric Pi Ring (Top-Right) & Counter-Ring (Bottom-Left)
      const drawOrbit = (cx, cy, radius, angle, color) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle);
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.2;
        ctx.setLineDash([7, 7]);
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.stroke();
        // Orbiting pixel dot
        ctx.setLineDash([]);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(radius - 3, -3, 6, 6);
        ctx.restore();
      };

      drawOrbit(width * 0.88, height * 0.18, isMobile ? 55 : 95, t * 0.35, 'rgba(56, 189, 248, 0.22)');
      drawOrbit(width * 0.12, height * 0.82, isMobile ? 45 : 80, -t * 0.45, 'rgba(129, 140, 248, 0.22)');

      // Connected Graph Nodes
      const maxDist = isMobile ? 105 : 145;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        // Draw edges to nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            ctx.strokeStyle = `rgba(96, 165, 250, ${(1 - dist / maxDist) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }

        // Subtle interactive tether to cursor
        const mDist = Math.hypot(n.x - mouse.x, n.y - mouse.y);
        if (mDist < 170) {
          ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - mDist / 170) * 0.35})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        // Pixel square node
        ctx.fillStyle = 'rgba(125, 211, 252, 0.5)';
        ctx.fillRect(n.x - n.r, n.y - n.r, n.r * 2, n.r * 2);
      }

      // Drifting Mathematical Symbols
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (const s of symbols) {
        s.x += s.vx + Math.sin(t + s.phase) * 0.15;
        s.y += s.vy;

        if (s.y < -30) {
          s.y = height + 30;
          s.x = Math.random() * width;
        }
        if (s.x < -40) s.x = width + 40;
        if (s.x > width + 40) s.x = -40;

        const pulse = s.opacity + Math.sin(t * 2 + s.phase) * 0.05;
        ctx.font = `700 ${s.size}px ui-monospace, SFMono-Regular, Menlo, monospace`;
        ctx.fillStyle = `rgba(147, 197, 253, ${Math.max(0.05, pulse)})`;
        ctx.fillText(s.text, s.x, s.y);
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
};

export default MathMotionBackdrop;