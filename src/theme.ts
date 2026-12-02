"use client";
import { createTheme } from "@mui/material/styles";

// One dark theme for every page, built from the home page's black
// background and the purple accents used across the site.
export const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#b388ff" },
    secondary: { main: "#8a2be2" },
    background: { default: "#000000", paper: "#121212" },
    text: { primary: "#f5f5f5", secondary: "#b0b0b0" },
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: "Roboto, system-ui, -apple-system, sans-serif",
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        // Soft purple aurora behind every page. A fixed layer (rather than
        // background-attachment: fixed, which iOS ignores) so it stays put
        // while long pages scroll.
        "body::before": {
          content: '""',
          position: "fixed",
          inset: 0,
          zIndex: -1,
          pointerEvents: "none",
          background:
            "radial-gradient(60vmax 40vmax at 15% 10%, rgba(138,43,226,0.22), transparent 60%), radial-gradient(50vmax 35vmax at 90% 85%, rgba(179,136,255,0.14), transparent 60%), #000",
        },
        // Translucent surface for cards, rows and panels on top of the
        // background. No backdrop blur here: these sit over a moving
        // canvas, and blurring dozens of them every frame is costly on
        // phones.
        ".surface": {
          backgroundColor: "rgba(14, 14, 18, 0.72)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
        },
        // Deep links: anchored spots stop a little below the top edge, and
        // copy-link buttons appear on hover (always faintly on touch).
        "[id]": { scrollMarginTop: 24 },
        ".copy-link": { opacity: 0, transition: "opacity 0.2s" },
        "*:hover > .copy-link, .copy-link:focus-visible": { opacity: 1 },
        "@media (hover: none)": { ".copy-link": { opacity: 0.6 } },
        a: { color: "#b388ff" },
        "a:hover": { color: "#d1b3ff" },
        ":focus-visible": {
          outline: "2px solid #b388ff",
          outlineOffset: 2,
        },
        ".skip-link": {
          position: "absolute",
          left: -9999,
          top: 8,
          zIndex: 2000,
          padding: "8px 12px",
          background: "#121212",
          borderRadius: 8,
        },
        ".skip-link:focus": { left: 8 },
        "@keyframes fadeIn": {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
        "@keyframes riseIn": {
          from: { opacity: 0, transform: "translateY(14px)" },
          to: { opacity: 1, transform: "none" },
        },
        "@keyframes shimmer": {
          from: { backgroundPosition: "0% 50%" },
          to: { backgroundPosition: "200% 50%" },
        },
        // Scroll-driven reveal: list rows and timeline entries rise in as
        // they scroll into view. Browsers without scroll timelines just
        // show the content, and no JavaScript is involved.
        "@supports (animation-timeline: view())": {
          ".reveal": {
            animation: "riseIn linear both",
            animationTimeline: "view()",
            animationRange: "entry 0% cover 20%",
          },
        },
        ".gradient-text": {
          backgroundImage:
            "linear-gradient(90deg, #ffffff 0%, #d1b3ff 25%, #8a2be2 50%, #d1b3ff 75%, #ffffff 100%)",
          backgroundSize: "200% auto",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
          animation: "shimmer 8s linear infinite",
        },
        "@media (prefers-reduced-motion: reduce)": {
          "*, *::before, *::after": {
            animationDuration: "0.01ms !important",
            animationIterationCount: "1 !important",
            transitionDuration: "0.01ms !important",
          },
          ".reveal": { animation: "none !important" },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: "none" },
      },
    },
  },
});
