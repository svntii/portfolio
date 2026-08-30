"use client";
import { useState } from "react";
import Box from "@mui/material/Box";
import { motion } from "framer-motion";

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
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <ParticlesComponent />
      <Box sx={{ ...homeBoxStyle }}>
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
    </motion.main>
  );
}
