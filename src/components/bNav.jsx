"use client";
import React from "react";
import Paper from "@mui/material/Paper";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import HomeIcon from "@mui/icons-material/Home";
import RssFeedIcon from "@mui/icons-material/RssFeed";
import WorkHistoryIcon from "@mui/icons-material/WorkHistory";
import CodeIcon from "@mui/icons-material/Code";
import Link from "next/link";
import GetAppIcon from "@mui/icons-material/GetApp";
import { usePathname } from "next/navigation";
import CameraIcon from "@mui/icons-material/Camera";

const RESUME_PATH = "/SJRODRIGUEZ_ATS.pdf";

function currentValue(path) {
  if (path === "/project" || path.startsWith("/project/")) return 0;
  if (path === "/blog" || path.startsWith("/blog/")) return 1;
  if (path === "/career") return 3;
  if (path === "/captured") return 4;
  if (path === "/") return 2;
  return false;
}

const iconStyle = { fontSize: 28 };

export function BottomNav() {
  const pathname = usePathname() ?? "/";
  const value = currentValue(pathname);

  return (
    <Paper
      component="nav"
      aria-label="Main"
      elevation={0}
      sx={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1100,
        borderTop: 1,
        borderColor: "rgba(255,255,255,0.08)",
        bgcolor: "rgba(10,10,10,0.72)",
        backdropFilter: "blur(14px) saturate(160%)",
        WebkitBackdropFilter: "blur(14px) saturate(160%)",
        pb: "env(safe-area-inset-bottom)",
      }}
    >
      <BottomNavigation
        value={value}
        showLabels
        sx={{
          bgcolor: "transparent",
          "& .MuiBottomNavigationAction-root": {
            minWidth: 0,
            px: 0.5,
            transition: "color 0.2s",
            "&:hover": { color: "primary.main" },
          },
          "& .Mui-selected .MuiSvgIcon-root": {
            filter: "drop-shadow(0 0 8px rgba(179,136,255,0.75))",
          },
          "& .MuiBottomNavigationAction-label": {
            fontSize: { xs: "0.7rem", sm: "0.8rem" },
          },
        }}
      >
        <BottomNavigationAction
          label="Projects"
          icon={<CodeIcon style={iconStyle} />}
          LinkComponent={Link}
          href="/project"
          aria-current={value === 0 ? "page" : undefined}
        />
        <BottomNavigationAction
          label="Blog"
          icon={<RssFeedIcon style={iconStyle} />}
          LinkComponent={Link}
          href="/blog"
          aria-current={value === 1 ? "page" : undefined}
        />
        <BottomNavigationAction
          label="Home"
          icon={<HomeIcon style={iconStyle} />}
          LinkComponent={Link}
          href="/"
          aria-current={value === 2 ? "page" : undefined}
        />
        <BottomNavigationAction
          label="Career"
          icon={<WorkHistoryIcon style={iconStyle} />}
          LinkComponent={Link}
          href="/career"
          aria-current={value === 3 ? "page" : undefined}
        />
        <BottomNavigationAction
          label="Photos"
          icon={<CameraIcon style={iconStyle} />}
          LinkComponent={Link}
          href="/captured"
          aria-current={value === 4 ? "page" : undefined}
        />
        <BottomNavigationAction
          label="Resume"
          icon={<GetAppIcon style={iconStyle} />}
          component="a"
          href={RESUME_PATH}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Resume (PDF, opens in a new tab)"
        />
      </BottomNavigation>
    </Paper>
  );
}
