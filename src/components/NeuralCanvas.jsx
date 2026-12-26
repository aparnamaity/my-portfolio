import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Subtle interactive neural constellation rendered on a full-bleed canvas
 * behind the Hero section. Nodes drift slowly and form purple synapses near
 * the pointer — strictly using the portfolio's cream, dark, and purple palette.
 */
export default function NeuralCanvas() {
  const canvasRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animId;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: -9999, y: -9999 };
    const NODE_COUNT = window.innerWidth < 640 ? 24 : 42;
    const MAX_DIST = window.innerWidth < 640 ? 110 : 145;
    const MOUSE_DIST = 170;

    const nodes = Array.from({ length: NODE_COUNT }, (_, idx) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: idx % 5 === 0 ? 3 : 2,
      accent: idx % 5 === 0,
    }));

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (advance) => {
      ctx.clearRect(0, 0, width, height);

      // Move nodes
      if (advance) {
        for (const n of nodes) {
          const px = n.x * width + n.vx;
          const py = n.y * height + n.vy;
          if (px < 0 || px > width) n.vx *= -1;
          if (py < 0 || py > height) n.vy *= -1;
          n.x = Math.min(1, Math.max(0, (n.x * width + n.vx) / Math.max(1, width)));
          n.y = Math.min(1, Math.max(0, (n.y * height + n.vy) / Math.max(1, height)));
        }
      }

      // Draw edges between nearby nodes
      for (let i = 0; i < nodes.length; i += 1) {
        const ax = nodes[i].x * width;
        const ay = nodes[i].y * height;

        for (let j = i + 1; j < nodes.length; j += 1) {
          const bx = nodes[j].x * width;
          const by = nodes[j].y * height;
          const dx = ax - bx;
          const dy = ay - by;
          const dist = Math.hypot(dx, dy);

          if (dist < MAX_DIST) {
            const alpha = (1 - dist / MAX_DIST) * 0.16;
            const isPurple = nodes[i].accent || nodes[j].accent;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.strokeStyle = isPurple
              ? `rgba(122, 93, 201, ${alpha * 1.45})`
              : `rgba(41, 41, 41, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Interactive pointer synapses
        const mdx = ax - mouse.x;
        const mdy = ay - mouse.y;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < MOUSE_DIST) {
          const alpha = (1 - mdist / MOUSE_DIST) * 0.42;
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(122, 93, 201, ${alpha})`;
          ctx.lineWidth = 1.25;
          ctx.stroke();
        }
      }

      // Draw nodes
      for (const n of nodes) {
        const nx = n.x * width;
        const ny = n.y * height;
        ctx.beginPath();
        ctx.arc(nx, ny, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.accent ? 'rgba(122, 93, 201, 0.5)' : 'rgba(41, 41, 41, 0.25)';
        ctx.fill();
      }
    };

    const handleMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    resize();
    drawFrame(false);

    if (!prefersReducedMotion) {
      const loop = () => {
        drawFrame(true);
        animId = window.requestAnimationFrame(loop);
      };
      animId = window.requestAnimationFrame(loop);
    }

    window.addEventListener('resize', resize);
    const parent = canvas.parentElement;
    parent.addEventListener('pointermove', handleMove);
    parent.addEventListener('pointerleave', handleLeave);

    return () => {
      if (animId) window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      parent.removeEventListener('pointermove', handleMove);
      parent.removeEventListener('pointerleave', handleLeave);
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
