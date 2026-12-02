"use client";
import { useEffect, useMemo, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import {
  type ISourceOptions,
  MoveDirection,
  OutMode,
} from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";

// Background particles for the home page: a slow purple constellation.
// Hovering draws links to the pointer and clicking adds a few stars.
// They load after the page is interactive, stay behind the content, use
// fewer particles on small screens, and hold still for reduced motion.
export default function ParticlesComponent() {
  const [init, setInit] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [small, setSmall] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const width = window.matchMedia("(max-width: 600px)");
    const update = () => {
      setReduceMotion(motion.matches);
      setSmall(width.matches);
    };
    update();
    motion.addEventListener("change", update);
    width.addEventListener("change", update);

    let cancelled = false;
    const start = () =>
      initParticlesEngine(async (engine) => {
        await loadSlim(engine);
      }).then(() => {
        if (!cancelled) setInit(true);
      });
    const idle = (
      window as Window & {
        requestIdleCallback?: (cb: () => void) => number;
      }
    ).requestIdleCallback;
    if (idle) idle(start);
    else setTimeout(start, 200);

    return () => {
      cancelled = true;
      motion.removeEventListener("change", update);
      width.removeEventListener("change", update);
    };
  }, []);

  const options: ISourceOptions = useMemo(
    () => ({
      fpsLimit: 60,
      fullScreen: {
        enable: true,
        zIndex: 0,
      },
      interactivity: {
        events: {
          onHover: {
            enable: !reduceMotion,
            mode: "grab",
          },
          onClick: {
            enable: !reduceMotion,
            mode: "push",
          },
        },
        modes: {
          grab: {
            distance: 180,
            links: { opacity: 0.55, color: "#b388ff" },
          },
          push: { quantity: 3 },
        },
      },
      particles: {
        color: { value: ["#ffffff", "#d1b3ff", "#b388ff", "#8a2be2"] },
        links: {
          color: "#b388ff",
          distance: 150,
          enable: true,
          opacity: 0.22,
          width: 1,
        },
        move: {
          direction: MoveDirection.none,
          enable: !reduceMotion,
          outModes: { default: OutMode.out },
          random: false,
          speed: 1.6,
          straight: false,
        },
        number: {
          density: { enable: true },
          value: small ? 45 : 90,
          limit: { value: small ? 70 : 140 },
        },
        opacity: {
          value: { min: 0.25, max: 0.8 },
          animation: { enable: !reduceMotion, speed: 0.6, sync: false },
        },
        shape: { type: "circle" },
        size: { value: { min: 1, max: 3.5 } },
      },
      detectRetina: true,
    }),
    [reduceMotion, small]
  );

  if (!init) return null;
  return <Particles id="tsparticles" options={options} />;
}
