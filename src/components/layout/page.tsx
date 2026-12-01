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
        <Typography
          variant="h4"
          component="h1"
          sx={{
            mb: 3,
            pb: 1.5,
            fontWeight: 700,
            letterSpacing: "-0.01em",
            position: "relative",
            "&::after": {
              content: '""',
              position: "absolute",
              left: 0,
              bottom: 0,
              width: 72,
              height: 3,
              borderRadius: 2,
              background: "linear-gradient(90deg, #b388ff, #8a2be2)",
            },
          }}
        >
          {title}
        </Typography>
      )}
      {children}
    </Box>
  );
}
