import { useEffect, useRef } from 'react';

interface DotMatrixCanvasProps {
  variant?: 'white' | 'cobalt';
}

/**
 * Interactive geometric dot-matrix canvas echoing the signature "●" in studi● Aisehi.
 * Strictly renders in pure #FEFEFE (on #0A26C7) or #0A26C7 (on #FEFEFE).
 */
export function DotMatrixCanvas({ variant = 'white' }: DotMatrixCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dotRgb = variant === 'white' ? '254, 254, 254' : '10, 38, 199';

    let width = 0;
    let height = 0;
    let rafId = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const spacing = width < 640 ? 40 : 48;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const t = time * 0.0011;

      const radius = 155;
      const activeNodes: { x: number; y: number; dist: number }[] = [];

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const baseX = c * spacing;
          const baseY = r * spacing;
          const dx = baseX - pointer.x;
          const dy = baseY - pointer.y;
          const dist = Math.hypot(dx, dy);

          let x = baseX;
          let y = baseY;
          let size = 1.45;
          let alpha = 0.14 + Math.sin(t + c * 0.4 + r * 0.35) * 0.045;

          if (pointer.active && dist < radius) {
            const pull = (1 - dist / radius) ** 2;
            const angle = Math.atan2(dy, dx);
            x += Math.cos(angle) * pull * 18;
            y += Math.sin(angle) * pull * 18;
            size = 1.45 + pull * 3.8;
            alpha = 0.18 + pull * 0.68;
            if (dist < 115) {
              activeNodes.push({ x, y, dist });
            }
          }

          ctx.fillStyle = `rgba(${dotRgb}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (activeNodes.length > 1) {
        ctx.lineWidth = 0.8;
        for (let i = 0; i < activeNodes.length; i++) {
          const a = activeNodes[i];
          for (let j = i + 1; j < activeNodes.length; j++) {
            const b = activeNodes[j];
            const d = Math.hypot(a.x - b.x, a.y - b.y);
            if (d < 78) {
              const lineAlpha = (1 - d / 78) * 0.28;
              ctx.strokeStyle = `rgba(${dotRgb}, ${lineAlpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
    };

    const onLeave = () => {
      pointer.active = false;
    };

    resize();
    draw(0);

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
