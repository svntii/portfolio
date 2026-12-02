import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { ExpandableCard } from "../home/expandableCard";
import career from "@/app/career.json";

export function CareerBox({ expandedBox, setExpandedBox }) {
  const isExpanded = expandedBox === "career";
  const setExpanded = () => setExpandedBox(isExpanded ? null : "career");
  const recentCareer = career.jobs[0];

  return (
    <ExpandableCard
      index={4}
      id="career"
      title="Job History 💰"
      expanded={isExpanded}
      onToggle={setExpanded}
      collapsedHeight={48}
    >
      <Box display="flex" flexDirection="column">
        <Typography variant="caption" color="text.secondary">
          Most recent role
        </Typography>
        <Typography variant="body1" sx={{ mb: 0.5, fontWeight: "bold" }}>
          {recentCareer.title + " @ " + recentCareer.company}
        </Typography>
        <Typography variant="body2" sx={{ mb: 1 }}>
          {recentCareer.location}
        </Typography>
        <Link href="/career">
          <Typography variant="caption">View full history</Typography>
        </Link>
      </Box>
    </ExpandableCard>
  );
}
