import { useEffect, useRef } from 'react';

interface SnowfallCanvasProps {
  enabled: boolean;
}

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  opacity: number;
  swayOffset: number;
  swaySpeed: number;
  isGold: boolean;
}

export function SnowfallCanvas({ enabled }: SnowfallCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth || document.documentElement.clientWidth || 1280;
    let height = window.innerHeight || document.documentElement.clientHeight || 720;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const updateSize = () => {
      if (!canvas) return;
      width = window.innerWidth || document.documentElement.clientWidth || 1280;
      height = window.innerHeight || document.documentElement.clientHeight || 720;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    updateSize();

    const flakeCount = Math.min(115, Math.max(48, Math.floor(width / 15)));
    const flakes: Snowflake[] = Array.from({ length: flakeCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2.5 + 1.6,
      speedY: Math.random() * 0.75 + 0.45,
      speedX: (Math.random() - 0.5) * 0.3,
      opacity: Math.random() * 0.4 + 0.48,
      swayOffset: Math.random() * Math.PI * 2,
      swaySpeed: Math.random() * 0.015 + 0.008,
      isGold: i % 8 === 0,
    }));

    window.addEventListener('resize', updateSize, { passive: true });

    let tick = 0;
    const render = () => {
      tick += 1;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      for (const flake of flakes) {
        flake.y += flake.speedY;
        flake.x +=
          flake.speedX + Math.sin(tick * flake.swaySpeed + flake.swayOffset) * 0.32;

        if (flake.y > height + 12) {
          flake.y = -12;
          flake.x = Math.random() * width;
        }
        if (flake.x > width + 12) flake.x = -12;
        if (flake.x < -12) flake.x = width + 12;

        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius + 0.8, 0, Math.PI * 2);
        ctx.fillStyle = flake.isGold
          ? `rgba(180, 138, 35, ${flake.opacity * 0.32})`
          : `rgba(130, 155, 180, ${flake.opacity * 0.28})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fillStyle = flake.isGold
          ? `rgba(235, 200, 95, ${flake.opacity * 0.85})`
          : `rgba(255, 255, 255, ${flake.opacity})`;
        ctx.fill();
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', updateSize);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      className="snowfall-canvas"
      aria-hidden="true"
    />
  );
}
