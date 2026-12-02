"use client";
import { Box, Typography } from "@mui/material";
import { Page } from "../layout/page";
import { useCallback, useEffect, useRef, useState } from "react";
import IconButton from "@mui/material/IconButton";
import ButtonBase from "@mui/material/ButtonBase";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import Image from "next/image";

import { photosData } from "./photos";
import { CopyLink } from "../copyLink";

// initialSlug comes from a photo's own address, /captured/<slug>.
/** @param {{ initialSlug?: string }} props */
export function CapturedContent({ initialSlug } = {}) {
  return (
    <Page title="captured 📸" maxWidth={1100}>
      <Box sx={{ mx: { xs: -1.5, sm: 0 } }}>
        <Gallery initialSlug={initialSlug} />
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
function Gallery({ initialSlug }) {
  const trackRef = useRef(null);
  const initialIndex = Math.max(
    0,
    photosData.findIndex((photo) => photo.slug === initialSlug)
  );
  const [current, setCurrent] = useState(initialIndex);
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

  // Open on the linked photo, then keep the address bar on whichever
  // photo is showing, so copying the URL shares that photo. The page
  // only rewrites the address once the visitor moves to another photo.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let shown = initialIndex;
    if (initialIndex) track.scrollLeft = initialIndex * track.clientWidth;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const index = Math.round(track.scrollLeft / Math.max(track.clientWidth, 1));
        setCurrent(index);
        if (index !== shown && photosData[index]) {
          shown = index;
          window.history.replaceState(
            window.history.state,
            "",
            `/captured/${photosData[index].slug}`
          );
        }
      });
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      track.removeEventListener("scroll", onScroll);
    };
  }, [initialIndex]);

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
                  priority={index === initialIndex}
                  sizes="(max-width: 1100px) 100vw, 1100px"
                  style={{ objectFit: "contain" }}
                />
              </Box>
              <Typography component="figcaption" sx={{ mt: 2, textAlign: "center" }}>
                <Box
                  component="span"
                  sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, fontWeight: 500 }}
                >
                  {photo.alt}
                  <CopyLink
                    href={`/captured/${photo.slug}`}
                    label={`the photo ${photo.alt}`}
                    sx={{ opacity: 0.7 }}
                  />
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
