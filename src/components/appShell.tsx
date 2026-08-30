"use client";
import React from "react";
import CssBaseline from "@mui/material/CssBaseline";
import { BottomNav } from "./bNav";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <CssBaseline />
      {children}
      <BottomNav />
    </>
  );
}
