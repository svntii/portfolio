"use client";
import { Box, Stack, Typography, Paper } from "@mui/material";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image";

const photosData = [
  {
    project: "misc",
    date: "2024-05-18",
    src: "/captures/misc/20240518_AlbChurch.JPG",
    camera: "",
    shotby: "Christian Matthew",
    model: "",
    alt: "Alberquerque Church",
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
    <Box
      component="main"
      sx={{
        maxWidth: 1100,
        mx: "auto",
        px: { xs: 1, sm: 3 },
        pt: { xs: 2, md: 4 },
        pb: 14,
        animation: "fadeIn 0.5s ease-out",
        "& .slick-dots li button:before": { color: "#fff" },
        "& .slick-dots li.slick-active button:before": { color: "#b388ff" },
      }}
    >
      <Typography variant="h4" component="h1" sx={{ mb: 2, px: 1 }}>
        captured 📸
      </Typography>
      <Gallery />
    </Box>
  );
}

function Gallery() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    accessibility: true,
    arrows: true,
  };

  return (
    <Slider {...settings}>
      {photosData.map((photo, index) => (
        <Paper elevation={3} sx={{ padding: { xs: 1, sm: 2 }, margin: { xs: 1, sm: 2 } }} key={photo.src}>
          <Stack
            direction="column"
            justifyContent="flex-start"
            alignItems="center"
            spacing={3}
          >
            <div
              style={{
                position: "relative",
                width: "100%",
                height: "60vh",
              }}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                priority={index === 0}
                sizes="(max-width: 1100px) 100vw, 1100px"
                style={{ objectFit: "contain" }}
              />
            </div>
            <Box
              sx={{
                textAlign: "left",
                bgcolor: "rgba(255,255,255,0.06)",
                color: "text.secondary",
                borderRadius: 1,
                p: 1.5,
              }}
            >
              <Typography variant="body1">project: {photo.project}</Typography>
              <Typography variant="body1">date: {photo.date}</Typography>
              <Typography variant="body1">camera: {photo.camera}</Typography>
              <Typography variant="body1">shot by: {photo.shotby}</Typography>
              <Typography variant="body1">
                model: {photo.model || "n/a"}
              </Typography>
            </Box>
          </Stack>
        </Paper>
      ))}
    </Slider>
  );
}
