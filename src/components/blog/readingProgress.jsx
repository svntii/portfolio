"use client";
import { useEffect, useRef } from "react";

// A thin gradient bar at the top of a post that fills as you read.
// It updates a transform directly on scroll, so React never re-renders.
export function ReadingProgress() {
  const bar = useRef(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const progress = max > 0 ? Math.min(1, doc.scrollTop / max) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${progress})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={bar}
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 3,
        zIndex: 1200,
        transform: "scaleX(0)",
        transformOrigin: "0 50%",
        background: "linear-gradient(90deg, #8a2be2, #b388ff, #d1b3ff)",
        boxShadow: "0 0 10px rgba(179,136,255,0.6)",
      }}
    />
  );
}
