"use client";
import React, { useId } from "react";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

// A home-page card that previews its content and expands on click or
// keyboard. The header is a real button with aria-expanded, so it works
// with Tab/Enter/Space and screen readers; clicking the card body still
// toggles it, except when the click lands on a link inside.
export function ExpandableCard({
  title,
  heading,
  expanded,
  onToggle,
  collapsedHeight,
  children,
}: {
  title?: React.ReactNode;
  heading?: React.ReactNode;
  expanded: boolean;
  onToggle: () => void;
  collapsedHeight: number;
  children: React.ReactNode;
}) {
  const bodyId = useId();

  const onBodyClick = (event: React.MouseEvent) => {
    if ((event.target as HTMLElement).closest("a")) return;
    onToggle();
  };

  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        zIndex: 2,
        width: "100%",
        maxWidth: 600,
        mt: 2,
        bgcolor: "background.paper",
        border: 1,
        borderColor: expanded ? "primary.main" : "divider",
        borderRadius: 2,
        transition: "border-color 0.2s",
        "&:hover": { borderColor: "primary.main" },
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
          px: 2,
          pt: 2,
          pb: 1,
          borderRadius: 2,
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
            color: "text.secondary",
            transform: expanded ? "rotate(180deg)" : "none",
            transition: "transform 0.2s",
          }}
        />
      </ButtonBase>
      <Box
        id={bodyId}
        onClick={onBodyClick}
        sx={{
          px: 2,
          pb: 2,
          maxHeight: expanded ? "none" : collapsedHeight,
          overflow: "hidden",
          cursor: "pointer",
          position: "relative",
          ...(!expanded && {
            "&::after": {
              content: '""',
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: 24,
              background:
                "linear-gradient(to bottom, rgba(18,18,18,0), #121212)",
              pointerEvents: "none",
            },
          }),
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
