"use client";
import { useEffect, useMemo, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import {
  type ISourceOptions,
  MoveDirection,
  OutMode,
} from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";

// Background particles for the home page. They load after the page is
// interactive, stay behind the content, use fewer particles on small
// screens, and hold still for people who ask for reduced motion.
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
            mode: "repulse",
          },
        },
        modes: {
          repulse: {
            distance: 200,
            duration: 0.4,
          },
        },
      },
      particles: {
        color: { value: "#ffffff" },
        links: {
          color: "#ffffff",
          distance: 150,
          enable: true,
          opacity: 0.5,
          width: 1,
        },
        move: {
          direction: MoveDirection.none,
          enable: !reduceMotion,
          outModes: { default: OutMode.out },
          random: false,
          speed: 6,
          straight: false,
        },
        number: {
          density: { enable: true },
          value: small ? 40 : 80,
        },
        opacity: { value: 0.5 },
        shape: { type: "circle" },
        size: { value: { min: 1, max: 5 } },
      },
      detectRetina: true,
    }),
    [reduceMotion, small]
  );

  if (!init) return null;
  return <Particles id="tsparticles" options={options} />;
}
