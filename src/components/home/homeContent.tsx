"use client";
import { useState } from "react";
import Box from "@mui/material/Box";

import { Profile } from "./profileBox";
import { BlogList } from "../blog/blogList";
import { CareerBox } from "../career/careerBox";
import config from "@/app/config.json";
import { homeBoxStyle } from "@/app/styles";
import ParticlesComponent from "@/components/particles";

export function HomeContent({
  allPostsData,
}: {
  allPostsData: { id: string; date: string; title: string }[];
}) {
  const [expandedBox, setExpandedBox] = useState<string | null>(null);

  return (
    <Box
      component="main"
      sx={{
        animation: "fadeIn 0.5s ease-out",
        minHeight: "100dvh",
        // Soft purple aurora behind the particles.
        background:
          "radial-gradient(60vmax 40vmax at 15% 10%, rgba(138,43,226,0.22), transparent 60%), radial-gradient(50vmax 35vmax at 90% 85%, rgba(179,136,255,0.14), transparent 60%), #000",
        backgroundAttachment: "fixed",
      }}
    >
      <ParticlesComponent />
      <Box sx={homeBoxStyle}>
        <Profile
          name={config.profile.name}
          title={config.profile.title}
          description={config.profile.description}
          interests={config.profile.interests}
          socials={[
            config.profile.socials.github,
            config.profile.socials.linkedin,
            config.profile.socials.twitter,
            config.profile.socials.email,
          ]}
          expandedBox={expandedBox}
          setExpandedBox={setExpandedBox}
        />
        <BlogList
          allPostsData={allPostsData}
          expandedBox={expandedBox}
          setExpandedBox={setExpandedBox}
        />
        <CareerBox expandedBox={expandedBox} setExpandedBox={setExpandedBox} />
      </Box>
    </Box>
  );
}
