"use client";
import React from "react";
import { usePathname } from "next/navigation";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { BottomNav } from "./bNav";
import ParticlesComponent from "./particles";
import { theme } from "@/theme";

export function AppShell({ children }: { children: React.ReactNode }) {
  // The aurora (a fixed layer in the theme) and the particles sit behind
  // every page. The shell lives in the root layout, so the particles start
  // once and keep running as you move between pages. Away from the home
  // page they fade back so long text stays easy to read.
  const home = usePathname() === "/";

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline enableColorScheme />
      <a href="#content" className="skip-link">
        Skip to content
      </a>
      <div
        aria-hidden
        style={{ opacity: home ? 1 : 0.5, transition: "opacity 0.6s ease" }}
      >
        <ParticlesComponent />
      </div>
      <div id="content" style={{ position: "relative", zIndex: 1 }}>
        {children}
      </div>
      <BottomNav />
    </ThemeProvider>
  );
}
