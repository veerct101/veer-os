import { useEffect, useRef } from 'react';
import './MatrixRain.css';

const GLYPHS =
  '01ABCDEFGHIJKLMNOPQRSTUVWXYZアイウエオカキクケコサシスセソタチツテト<>/{}[]$#';

/**
 * Optional subtle Matrix background effect toggled via the `matrix` command.
 * Pointer-events are disabled so it never intercepts clicks or scrolling.
 */
export function MatrixRain({ active }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const fontSize = 14;
    let width = 0;
    let height = 0;
    let columns = 0;
    let drops = [];
    let animationId = 0;
    let lastDraw = 0;

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      columns = Math.ceil(width / fontSize);
      drops = Array.from({ length: columns }, () =>
        Math.floor(Math.random() * (height / fontSize))
      );
    };

    const draw = (timestamp) => {
      animationId = window.requestAnimationFrame(draw);
      if (timestamp - lastDraw < 55) return;
      lastDraw = timestamp;

      ctx.fillStyle = 'rgba(6, 8, 10, 0.08)';
      ctx.fillRect(0, 0, width, height);

      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;

      for (let i = 0; i < drops.length; i += 1) {
        const char = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        ctx.fillStyle =
          Math.random() > 0.92 ? 'rgba(56, 189, 248, 0.72)' : 'rgba(245, 185, 66, 0.5)';
        ctx.fillText(char, x, y);

        if (y > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i] += 1;
      }
    };

    resize();
    window.addEventListener('resize', resize);
    animationId = window.requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(animationId);
      ctx.clearRect(0, 0, width, height);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      className="matrix-rain-canvas"
      aria-hidden="true"
    />
  );
}
