"use client";
import { useState } from "react";
import IconButton from "@mui/material/IconButton";
import LinkIcon from "@mui/icons-material/Link";
import CheckIcon from "@mui/icons-material/Check";

// A small button that copies a deep link to this spot (a heading, a role,
// a photo) and puts it in the address bar. It shows on hover on desktop
// and stays faintly visible on touch screens (see .copy-link in the theme).
export function CopyLink({
  href,
  label,
  sx,
}: {
  href: string; // "#section" or "/path#section"
  label: string; // what the link points to, for screen readers
  sx?: object;
}) {
  const [copied, setCopied] = useState(false);

  const onClick = async (event: React.MouseEvent) => {
    event.stopPropagation();
    const url = new URL(href, window.location.href);
    if (url.pathname === window.location.pathname) {
      window.history.replaceState(window.history.state, "", url.pathname + url.hash);
    }
    try {
      await navigator.clipboard.writeText(url.toString());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // No clipboard access: the address bar already holds the link.
    }
  };

  return (
    <IconButton
      className="copy-link"
      size="small"
      onClick={onClick}
      aria-label={copied ? "Link copied" : `Copy link to ${label}`}
      title={copied ? "Link copied" : "Copy link"}
      sx={{ color: copied ? "primary.main" : "text.secondary", ...sx }}
    >
      {copied ? <CheckIcon fontSize="small" /> : <LinkIcon fontSize="small" />}
      <span aria-live="polite" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
        {copied ? "Link copied" : ""}
      </span>
    </IconButton>
  );
}
