import { useEffect, useRef } from "react";

type Blob = {
  x: number;
  y: number;
  r: number;
  hue: [number, number, number];
  dx: number;
  dy: number;
  phase: number;
};

/**
 * Soft animated "aurora" of drifting gradient blobs rendered to canvas.
 * GPU-light, blurred heavily for a premium ambient glow behind content.
 */
export default function AuroraBackground({
  className = "",
  intensity = 1,
}: {
  className?: string;
  intensity?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;

    const palette: [number, number, number][] = [
      [109, 94, 248], // iris
      [79, 168, 255], // sky
      [255, 138, 91], // sunset
      [139, 128, 255], // light iris
    ];

    let blobs: Blob[] = [];

    const seed = () => {
      blobs = Array.from({ length: 5 }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: (Math.min(w, h) * (0.32 + Math.random() * 0.22)),
        hue: palette[i % palette.length],
        dx: (Math.random() - 0.5) * 0.18,
        dy: (Math.random() - 0.5) * 0.18,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    let raf = 0;
    let t = 0;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (const b of blobs) {
        b.x += b.dx;
        b.y += b.dy;
        if (b.x < -b.r) b.x = w + b.r;
        if (b.x > w + b.r) b.x = -b.r;
        if (b.y < -b.r) b.y = h + b.r;
        if (b.y > h + b.r) b.y = -b.r;
        const pulse = 1 + Math.sin(t * 0.0008 + b.phase) * 0.08;
        const r = b.r * pulse;
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, r);
        const [rr, gg, bb] = b.hue;
        g.addColorStop(0, `rgba(${rr},${gg},${bb},${0.42 * intensity})`);
        g.addColorStop(0.5, `rgba(${rr},${gg},${bb},${0.12 * intensity})`);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(b.x, b.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
      t += 16;
      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);

    if (reduced) {
      draw();
      cancelAnimationFrame(raf);
    } else {
      raf = requestAnimationFrame(draw);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [intensity]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={`pointer-events-none absolute inset-0 h-full w-full blur-[60px] ${className}`}
    />
  );
}
