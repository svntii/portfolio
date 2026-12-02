"use client";
import { Box, Typography } from "@mui/material";
import { Page } from "../layout/page";
import { useCallback, useEffect, useRef, useState } from "react";
import IconButton from "@mui/material/IconButton";
import ButtonBase from "@mui/material/ButtonBase";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import Image from "next/image";

const photosData = [
  {
    project: "misc",
    date: "2024-05-18",
    src: "/captures/misc/20240518_AlbChurch.JPG",
    camera: "",
    shotby: "Christian Matthew",
    model: "",
    alt: "Albuquerque Church",
  },
  {
    project: "misc",
    date: "2024-05-18",
    src: "/captures/misc/20240518_standing.JPG",
    camera: "",
    shotby: "Christian Matthew",
    model: "@svntiiago",
    alt: "Standing",
  },
  {
    project: "misc",
    date: "2024-05-18",
    src: "/captures/misc/20240518_tent.JPG",
    camera: "",
    shotby: "Christian Matthew",
    model: "",
    alt: "Tent in the morning",
  },
  {
    project: "misc",
    date: "2024-05-18",
    src: "/captures/misc/20240518_arches.JPG",
    camera: "",
    shotby: "Christian Matthew",
    model: "@svntiiago",
    alt: "Santiago in the Distance",
  },
  {
    project: "misc",
    date: "2024-05-18",
    src: "/captures/misc/20240518_arch.JPG",
    camera: "",
    shotby: "Christian Matthew",
    model: "",
    alt: "Arches in the sky",
  },
  {
    project: "misc",
    date: "2022-07-07",
    src: "/captures/misc/20220707_lostPath..jpg",
    camera: "iphone xr",
    shotby: "Santiago Rodriguez",
    model: "",
    alt: "Lost Path",
  },
  {
    project: "misc",
    date: "2024-08-20",
    src: "/captures/misc/20240820_highline.jpeg",
    camera: "Sony a6000 50mm",
    shotby: "@svntiiago",
    model: "",
    alt: "8th (I think) Ave near Red Tree on Highline",
  },
  {
    project: "misc",
    date: "2024-08-21",
    src: "/captures/misc/20240821_AAOverMets.jpeg",
    camera: "Sony a6000 50mm",
    shotby: "@svntiiago",
    model: "",
    alt: "American Airlines over Citi Field",
  },
];

export function CapturedContent() {
  return (
    <Page title="captured 📸" maxWidth={1100}>
      <Box sx={{ mx: { xs: -1.5, sm: 0 } }}>
        <Gallery />
      </Box>
    </Page>
  );
}

// One line of details under a photo, leaving out anything blank.
function details(photo) {
  return [
    photo.shotby && `Shot by ${photo.shotby}`,
    photo.model && `Model ${photo.model}`,
    photo.camera,
    photo.date,
  ]
    .filter(Boolean)
    .join(" · ");
}

const arrowSx = {
  position: "absolute",
  top: "calc(31vh + 16px)",
  transform: "translateY(-50%)",
  zIndex: 1,
  color: "#fff",
  bgcolor: "rgba(0, 0, 0, 0.45)",
  border: 1,
  borderColor: "rgba(255, 255, 255, 0.15)",
  "&:hover": { bgcolor: "rgba(138, 43, 226, 0.45)" },
};

// A swipeable photo carousel built on CSS scroll snapping, so it needs no
// carousel library. Arrows and dots wrap around like before, the arrow
// keys work when it has focus, and photos past the first load lazily.
function Gallery() {
  const trackRef = useRef(null);
  const [current, setCurrent] = useState(0);
  const count = photosData.length;

  const go = useCallback(
    (index) => {
      const track = trackRef.current;
      if (!track) return;
      const next = (index + count) % count;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      track.scrollTo({ left: next * track.clientWidth, behavior: reduce ? "auto" : "smooth" });
    },
    [count]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() =>
        setCurrent(Math.round(track.scrollLeft / Math.max(track.clientWidth, 1)))
      );
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      track.removeEventListener("scroll", onScroll);
    };
  }, []);

  const onKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(current + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(current - 1);
    }
  };

  return (
    <Box
      component="section"
      aria-roledescription="carousel"
      aria-label="Photos"
      sx={{ position: "relative" }}
    >
      <IconButton aria-label="Previous photo" onClick={() => go(current - 1)} sx={{ ...arrowSx, left: { xs: 8, sm: -20 } }}>
        <ChevronLeftIcon />
      </IconButton>
      <IconButton aria-label="Next photo" onClick={() => go(current + 1)} sx={{ ...arrowSx, right: { xs: 8, sm: -20 } }}>
        <ChevronRightIcon />
      </IconButton>
      <Box
        ref={trackRef}
        tabIndex={0}
        onKeyDown={onKeyDown}
        sx={{
          display: "flex",
          overflowX: "auto",
          scrollSnapType: "x mandatory",
          overscrollBehaviorX: "contain",
          scrollbarWidth: "none",
          "&::-webkit-scrollbar": { display: "none" },
          borderRadius: 3,
        }}
      >
        {photosData.map((photo, index) => (
          <Box
            key={photo.src}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${count}`}
            sx={{
              flex: "0 0 100%",
              scrollSnapAlign: "start",
              scrollSnapStop: "always",
              px: { xs: 0.5, sm: 1 },
              boxSizing: "border-box",
            }}
          >
            <Box
              component="figure"
              sx={{
                m: 0,
                p: { xs: 1, sm: 2 },
                borderRadius: 3,
                bgcolor: "rgba(14, 14, 18, 0.72)",
                border: 1,
                borderColor: "rgba(255, 255, 255, 0.08)",
              }}
            >
              <Box sx={{ position: "relative", width: "100%", height: "62vh" }}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 1100px) 100vw, 1100px"
                  style={{ objectFit: "contain" }}
                />
              </Box>
              <Typography component="figcaption" sx={{ mt: 2, textAlign: "center" }}>
                <Box component="span" sx={{ display: "block", fontWeight: 500 }}>
                  {photo.alt}
                </Box>
                <Box
                  component="span"
                  sx={{ display: "block", color: "text.secondary", fontSize: "0.875rem" }}
                >
                  {details(photo)}
                </Box>
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
      <Box sx={{ display: "flex", justifyContent: "center", gap: 0.5, mt: 1.5 }}>
        {photosData.map((photo, index) => (
          <ButtonBase
            key={photo.src}
            aria-label={`Show photo ${index + 1}`}
            aria-current={index === current ? "true" : undefined}
            onClick={() => go(index)}
            sx={{ width: 24, height: 24, borderRadius: "50%" }}
          >
            <Box
              component="span"
              sx={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                bgcolor: index === current ? "primary.main" : "rgba(255,255,255,0.35)",
                transform: index === current ? "scale(1.25)" : "none",
                transition: "background-color 0.2s, transform 0.2s",
              }}
            />
          </ButtonBase>
        ))}
      </Box>
    </Box>
  );
}
