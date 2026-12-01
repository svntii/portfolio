"use client";
import React from "react";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { BottomNav } from "./bNav";
import { theme } from "@/theme";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline enableColorScheme />
      <a href="#content" className="skip-link">
        Skip to content
      </a>
      <div id="content">{children}</div>
      <BottomNav />
    </ThemeProvider>
  );
}
