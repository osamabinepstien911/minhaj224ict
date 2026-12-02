import { useEffect, useRef } from "react";

type Particle = {
  a: number;
  r: number;
  sp: number;
  s: number;
  t: number; // temperature 0 (cool, outer) → 1 (hot, inner)
};

type Star = { x: number; y: number; r: number; a: number; tw: number };

const TAU = Math.PI * 2;

/**
 * Cinematic black-hole opening: a Keplerian accretion disk with
 * gravitational lensing of the far side over the event horizon,
 * a photon ring, and a drifting star field.
 */
export default function BlackHole({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const reduce =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 1;
    let h = 1;
    let running = true;
    let visible = true;
    let raf = 0;
    let last = performance.now();
    let clock = 0;

    // --- glow sprites (pre-rendered so per-particle gradients are free) ---
    const makeSprite = (inner: string, mid: string) => {
      const c = document.createElement("canvas");
      c.width = c.height = 48;
      const g = c.getContext("2d")!;
      const grd = g.createRadialGradient(24, 24, 0, 24, 24, 24);
      grd.addColorStop(0, inner);
      grd.addColorStop(0.28, mid);
      grd.addColorStop(1, "rgba(255,110,20,0)");
      g.fillStyle = grd;
      g.fillRect(0, 0, 48, 48);
      return c;
    };
    const sprites = [
      makeSprite("rgba(255,255,255,1)", "rgba(255,232,196,0.9)"),
      makeSprite("rgba(255,246,226,1)", "rgba(255,178,88,0.85)"),
      makeSprite("rgba(255,214,150,1)", "rgba(255,116,24,0.8)"),
    ];

    // --- disk particles ---
    const N = 640;
    const parts: Particle[] = [];
    for (let i = 0; i < N; i++) {
      const u = Math.pow(Math.random(), 1.7);
      const r = 1.16 + u * 2.35;
      parts.push({
        a: Math.random() * TAU,
        r,
        sp: (0.62 / Math.pow(r, 1.5)) * (0.9 + Math.random() * 0.2),
        s: (1.5 + Math.random() * 3.2) / Math.pow(r, 0.6),
        t: Math.min(1, Math.max(0, (3.3 - r) / 2.15)) * (0.82 + Math.random() * 0.18),
      });
    }

    let stars: Star[] = [];

    const buildStars = () => {
      const count = Math.min(340, Math.max(90, Math.round((w * h) / 5400)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() < 0.9 ? Math.random() * 0.9 + 0.3 : Math.random() * 1.6 + 0.9,
        a: Math.random() * 0.55 + 0.18,
        tw: Math.random() * 2 + 0.6,
      }));
    };

    const resize = () => {
      // clientWidth/clientHeight ignore transforms, so scroll scaling is safe.
      const cw = canvas.clientWidth || window.innerWidth;
      const ch = canvas.clientHeight || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, cw);
      h = Math.max(1, ch);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStars();
      if (reduce) draw();
    };

    const drawDisk = (behind: boolean, cx: number, cy: number, base: number, sprite: HTMLCanvasElement[]) => {
      for (let i = 0; i < N; i++) {
        const p = parts[i];
        const sa = Math.sin(p.a);
        if (sa < 0 !== behind) continue;

        const ca = Math.cos(p.a);
        const rr = base * p.r;
        let sx = cx + ca * rr;
        let sy = cy + sa * rr * 0.31;

        if (behind) {
          // gravitational lensing: lift the far side up and over the shadow
          const depth = -sa;
          const prox = Math.max(0, 1 - Math.abs(ca) / 1.4);
          sy -= depth * prox * base * 0.8;
          sx += ca * prox * base * 0.12 * depth;
        }

        // relativistic beaming — the approaching side burns brighter
        const beam = 0.42 + 0.58 * (0.5 + 0.5 * ca);
        const fade = 1 - (p.r - 1.16) / 3.1;
        const alpha = Math.min(1, (0.14 + 0.66 * beam) * (0.32 + 0.68 * fade));

        const size = p.s * base * 0.045 * (0.72 + beam * 0.55) * (behind ? 0.86 : 1);

        ctx.globalAlpha = alpha;
        const sp = p.t > 0.66 ? sprite[0] : p.t > 0.32 ? sprite[1] : sprite[2];
        ctx.drawImage(sp, sx - size, sy - size, size * 2, size * 2);
      }
      ctx.globalAlpha = 1;
    };

    const draw = (dt = 0.016) => {
      clock += dt;
      const cx = w * 0.5;
      const cy = h * 0.47 + Math.sin(clock * 0.22) * (Math.min(w, h) * 0.006);
      const base = Math.min(w, h) * 0.128;

      // void
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#04060a";
      ctx.fillRect(0, 0, w, h);

      // ambient glow of the disk lighting the surrounding dust
      const glow = ctx.createRadialGradient(cx, cy, base * 0.7, cx, cy, Math.max(w, h) * 0.72);
      glow.addColorStop(0, "rgba(255,124,32,0.20)");
      glow.addColorStop(0.28, "rgba(150,64,24,0.11)");
      glow.addColorStop(0.62, "rgba(40,26,44,0.07)");
      glow.addColorStop(1, "rgba(4,6,10,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // star field
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const tw = 0.72 + 0.28 * Math.sin(clock * s.tw + i);
        ctx.globalAlpha = s.a * tw;
        ctx.fillStyle = "#e6edfb";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, TAU);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // disk — far side (lensed over the top), then the shadow, then near side
      ctx.globalCompositeOperation = "lighter";
      drawDisk(true, cx, cy, base, sprites);

      ctx.globalCompositeOperation = "source-over";
      ctx.beginPath();
      ctx.arc(cx, cy, base, 0, TAU);
      ctx.fillStyle = "#000000";
      ctx.fill();

      ctx.globalCompositeOperation = "lighter";
      drawDisk(false, cx, cy, base, sprites);

      // photon ring
      ctx.globalCompositeOperation = "source-over";
      const ring = ctx.createLinearGradient(cx - base, cy - base, cx + base, cy + base);
      ring.addColorStop(0, "rgba(255,248,236,0.95)");
      ring.addColorStop(0.45, "rgba(255,196,128,0.8)");
      ring.addColorStop(1, "rgba(255,116,20,0.92)");
      ctx.lineWidth = Math.max(1.1, base * 0.017);
      ctx.strokeStyle = ring;
      ctx.beginPath();
      ctx.arc(cx, cy, base + ctx.lineWidth * 0.5, 0, TAU);
      ctx.stroke();

      ctx.globalCompositeOperation = "lighter";
      ctx.lineWidth = Math.max(2, base * 0.075);
      ctx.strokeStyle = "rgba(255,138,44,0.16)";
      ctx.beginPath();
      ctx.arc(cx, cy, base * 1.07, 0, TAU);
      ctx.stroke();

      // innermost hot rim, brightest right where the disk meets the shadow
      ctx.lineWidth = Math.max(1, base * 0.03);
      ctx.strokeStyle = "rgba(255,224,181,0.5)";
      ctx.beginPath();
      ctx.arc(cx, cy, base * 1.015, Math.PI * 0.05, Math.PI * 0.72);
      ctx.stroke();
      ctx.globalCompositeOperation = "source-over";
    };

    const loop = (now: number) => {
      raf = 0;
      if (!running || !visible) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (!document.hidden) {
        for (let i = 0; i < N; i++) parts[i].a += parts[i].sp * dt;
        draw(dt);
      }
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (reduce || raf) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };

    const ro = new ResizeObserver(() => resize());
    ro.observe(canvas);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
      },
      { threshold: 0.01 },
    );
    io.observe(canvas);

    const onVis = () => {
      if (!document.hidden) start();
    };
    document.addEventListener("visibilitychange", onVis);

    resize();
    start();

    return () => {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={`block h-full w-full ${className}`} />;
}
