"use client";
import { useEffect, useRef } from "react";

// The site's background: a slow purple constellation. Pointer movement
// draws links to the pointer and a click adds a few stars. It is a small
// hand-written canvas loop (it replaced a particles library that weighed
// about 45 kB gzipped), starts once the page is idle, uses fewer stars on
// small screens, and holds still for people who prefer reduced motion.

const COLORS = ["#ffffff", "#d1b3ff", "#b388ff", "#8a2be2"];
const LINK_COLOR = "179, 136, 255"; // #b388ff
const LINK_DISTANCE = 150;
const LINK_OPACITY = 0.22;
const GRAB_DISTANCE = 180;
const GRAB_OPACITY = 0.55;
const SPEED = 1.6; // CSS pixels per frame at 60 fps
const FRAME_MS = 1000 / 60;

type Star = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
  alpha: number;
  dAlpha: number;
};

function makeStar(w: number, h: number, x?: number, y?: number): Star {
  const angle = Math.random() * Math.PI * 2;
  const speed = SPEED * (0.5 + Math.random() * 0.5);
  return {
    x: x ?? Math.random() * w,
    y: y ?? Math.random() * h,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    r: 1 + Math.random() * 2.5,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    alpha: 0.25 + Math.random() * 0.55,
    dAlpha: (Math.random() < 0.5 ? -1 : 1) * (0.003 + Math.random() * 0.004),
  };
}

export default function ParticlesComponent() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const smallScreen = window.matchMedia("(max-width: 600px)");
    let stars: Star[] = [];
    let w = 0;
    let h = 0;
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;
    let last = 0;
    let started = false;
    let disposed = false;

    // About as many stars as the old density setting gave: 90 on a
    // 1920x1080 screen (45 on phones), scaled by the window's area.
    const target = () =>
      Math.max(
        12,
        Math.round(
          (smallScreen.matches ? 45 : 90) * ((w * h) / (1920 * 1080))
        )
      );
    const limit = () => (smallScreen.matches ? 70 : 140);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const want = target();
      while (stars.length < want) stars.push(makeStar(w, h));
      if (stars.length > limit()) stars.length = limit();
      if (!started || motion.matches) draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;
      for (let i = 0; i < stars.length; i++) {
        const a = stars[i];
        for (let j = i + 1; j < stars.length; j++) {
          const b = stars[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          if (Math.abs(dx) > LINK_DISTANCE || Math.abs(dy) > LINK_DISTANCE) continue;
          const d = Math.hypot(dx, dy);
          if (d >= LINK_DISTANCE) continue;
          ctx.strokeStyle = `rgba(${LINK_COLOR}, ${LINK_OPACITY * (1 - d / LINK_DISTANCE)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
        if (pointer) {
          const d = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (d < GRAB_DISTANCE) {
            ctx.strokeStyle = `rgba(${LINK_COLOR}, ${GRAB_OPACITY * (1 - d / GRAB_DISTANCE)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }
      for (const s of stars) {
        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const step = (dt: number) => {
      const pad = 10;
      for (const s of stars) {
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        // Leave one edge, come back in on the opposite one.
        if (s.x < -pad) s.x = w + pad;
        else if (s.x > w + pad) s.x = -pad;
        if (s.y < -pad) s.y = h + pad;
        else if (s.y > h + pad) s.y = -pad;
        s.alpha += s.dAlpha * dt;
        if (s.alpha > 0.8 || s.alpha < 0.25) {
          s.dAlpha = -s.dAlpha;
          s.alpha = Math.min(0.8, Math.max(0.25, s.alpha));
        }
      }
    };

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (now - last < FRAME_MS - 1) return; // cap at 60 fps
      const dt = last ? Math.min((now - last) / FRAME_MS, 3) : 1;
      last = now;
      step(dt);
      draw();
    };

    const play = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (motion.matches) {
        pointer = null;
        draw();
      } else {
        frame = requestAnimationFrame(loop);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (motion.matches || e.pointerType !== "mouse") return;
      pointer = { x: e.clientX, y: e.clientY };
    };
    const onOut = (e: MouseEvent) => {
      if (!e.relatedTarget) pointer = null; // the pointer left the window
    };
    const onDown = (e: PointerEvent) => {
      if (motion.matches) return;
      for (let i = 0; i < 3; i++) stars.push(makeStar(w, h, e.clientX, e.clientY));
      if (stars.length > limit()) stars.splice(0, stars.length - limit());
    };

    const start = () => {
      if (started || disposed) return;
      started = true;
      resize();
      play();
      canvas.style.opacity = "1";
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("mouseout", onOut);
    motion.addEventListener("change", play);
    smallScreen.addEventListener("change", resize);

    const idle = (
      window as Window & { requestIdleCallback?: (cb: () => void) => number }
    ).requestIdleCallback;
    const timer = idle ? (idle(start), 0) : window.setTimeout(start, 200);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("mouseout", onOut);
      motion.removeEventListener("change", play);
      smallScreen.removeEventListener("change", resize);
      stars = [];
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
        opacity: 0,
        transition: "opacity 0.8s ease",
      }}
    />
  );
}
