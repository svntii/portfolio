"use client";
import { useEffect, useState } from "react";
import Box from "@mui/material/Box";

import { Profile } from "./profileBox";
import { BlogList } from "../blog/blogList";
import { CareerBox } from "../career/careerBox";
import config from "@/app/config.json";
import { homeBoxStyle } from "@/app/styles";

export function HomeContent({
  allPostsData,
}: {
  allPostsData: { id: string; date: string; title: string }[];
}) {
  const [expandedBox, setExpandedBox] = useState<string | null>(null);

  // Deep links to a card, like svntiiago.com/#socials, open that card and
  // scroll to it, on arrival and when the link changes on the page.
  useEffect(() => {
    const cards = ["bio", "interests", "socials", "blog", "career"];
    const openFromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!cards.includes(id)) return;
      setExpandedBox(id);
      requestAnimationFrame(() =>
        document.getElementById(id)?.scrollIntoView({ block: "start" })
      );
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  return (
    <Box
      component="main"
      sx={{
        animation: "fadeIn 0.5s ease-out",
        minHeight: "100dvh",
      }}
    >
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
