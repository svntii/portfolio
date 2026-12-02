"use client";
import React, { useId, useRef } from "react";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { CopyLink } from "../copyLink";

// A home-page card that previews its content and expands on click or
// keyboard. The header is a real button with aria-expanded, so it works
// with Tab/Enter/Space and screen readers; clicking the card body still
// toggles it, except when the click lands on a link or button inside.
//
// Look: frosted glass over the particles, a soft spotlight that follows
// the pointer, a purple glow on hover, and a staggered rise-in on load.
export function ExpandableCard({
  title,
  heading,
  expanded,
  onToggle,
  collapsedHeight,
  index = 0,
  id,
  children,
}: {
  title?: React.ReactNode;
  heading?: React.ReactNode;
  expanded: boolean;
  onToggle: () => void;
  collapsedHeight: number;
  index?: number;
  // Anchor for deep links: /#socials opens the page with this card open.
  id?: string;
  children: React.ReactNode;
}) {
  const bodyId = useId();
  const ref = useRef<HTMLElement>(null);

  const onBodyClick = (event: React.MouseEvent) => {
    if ((event.target as HTMLElement).closest("a, button")) return;
    onToggle();
  };

  // Write the pointer position into CSS variables; the spotlight is a
  // radial gradient that reads them, so no React re-render happens.
  const onPointerMove = (event: React.PointerEvent) => {
    const el = ref.current;
    if (!el || event.pointerType !== "mouse") return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--x", `${event.clientX - rect.left}px`);
    el.style.setProperty("--y", `${event.clientY - rect.top}px`);
  };

  return (
    <Box
      ref={ref}
      id={id}
      component="section"
      onPointerMove={onPointerMove}
      sx={{
        position: "relative",
        zIndex: 2,
        width: "100%",
        maxWidth: 600,
        mt: 2,
        overflow: "hidden",
        bgcolor: "rgba(18, 18, 18, 0.62)",
        backdropFilter: "blur(10px) saturate(140%)",
        WebkitBackdropFilter: "blur(10px) saturate(140%)",
        border: 1,
        borderColor: expanded ? "rgba(179, 136, 255, 0.7)" : "rgba(255, 255, 255, 0.1)",
        borderRadius: 3,
        boxShadow: expanded
          ? "0 0 0 1px rgba(179,136,255,0.25), 0 12px 40px -12px rgba(138,43,226,0.55)"
          : "0 8px 24px -16px rgba(0,0,0,0.8)",
        transition:
          "border-color 0.25s, box-shadow 0.25s, transform 0.25s cubic-bezier(.2,.8,.2,1)",
        animation: "riseIn 0.6s cubic-bezier(.2,.8,.2,1) backwards",
        animationDelay: `${index * 70}ms`,
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: 0,
          transition: "opacity 0.3s",
          background:
            "radial-gradient(420px circle at var(--x, 50%) var(--y, 0%), rgba(179,136,255,0.14), transparent 60%)",
        },
        "@media (hover: hover)": {
          "&:hover": {
            borderColor: "rgba(179, 136, 255, 0.7)",
            boxShadow:
              "0 0 0 1px rgba(179,136,255,0.25), 0 14px 44px -14px rgba(138,43,226,0.6)",
            transform: "translateY(-2px)",
          },
          "&:hover::before": { opacity: 1 },
        },
      }}
    >
      <ButtonBase
        onClick={onToggle}
        aria-expanded={expanded}
        aria-controls={bodyId}
        sx={{
          width: "100%",
          justifyContent: "space-between",
          alignItems: "flex-start",
          textAlign: "left",
          px: 2.5,
          pt: 2,
          pb: 1,
          borderRadius: 3,
        }}
      >
        <Box>
          {heading}
          {title && (
            <Typography variant="body1" component="h2" sx={{ fontWeight: 600 }}>
              {title}
            </Typography>
          )}
        </Box>
        <ExpandMoreIcon
          aria-hidden
          sx={{
            ml: 1,
            mt: 0.25,
            color: expanded ? "primary.main" : "text.secondary",
            transform: expanded ? "rotate(180deg)" : "none",
            transition: "transform 0.3s cubic-bezier(.2,.8,.2,1), color 0.3s",
          }}
        />
      </ButtonBase>
      {id && expanded && (
        <CopyLink
          href={`/#${id}`}
          label={`the ${id} card`}
          sx={{ position: "absolute", top: 14, right: 48, zIndex: 1, opacity: 0.8 }}
        />
      )}
      <Box
        id={bodyId}
        onClick={onBodyClick}
        sx={{
          position: "relative",
          px: 2.5,
          pb: 2,
          maxHeight: expanded ? "none" : collapsedHeight,
          overflow: "hidden",
          cursor: "pointer",
          // Fade the cut-off preview with a mask, so it blends with the
          // translucent card instead of painting a solid band.
          ...(!expanded && {
            maskImage: "linear-gradient(to bottom, #000 55%, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, #000 55%, transparent)",
          }),
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
