import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import React from "react";

// Shared page frame: readable width, responsive padding, room for the
// fixed bottom navigation, and a CSS fade-in that works before
// JavaScript loads (so content is never hidden waiting on hydration).
export function Page({
  title,
  maxWidth = 900,
  children,
}: {
  title?: React.ReactNode;
  maxWidth?: number | string;
  children: React.ReactNode;
}) {
  return (
    <Box
      component="main"
      sx={{
        maxWidth,
        mx: "auto",
        px: { xs: 2, sm: 4, md: 6 },
        pt: { xs: 3, md: 6 },
        pb: 14,
        animation: "fadeIn 0.5s ease-out",
      }}
    >
      {title && (
        <Typography variant="h4" component="h1" sx={{ mb: 3 }}>
          {title}
        </Typography>
      )}
      {children}
    </Box>
  );
}
