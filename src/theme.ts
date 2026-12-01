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
        "@media (prefers-reduced-motion: reduce)": {
          "*, *::before, *::after": {
            animationDuration: "0.01ms !important",
            transitionDuration: "0.01ms !important",
          },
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
