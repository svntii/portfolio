import React from "react";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { ExpandableCard } from "../home/expandableCard";
import Date from "../date";

export function BlogList({ allPostsData, expandedBox, setExpandedBox }) {
  const isExpanded = expandedBox === "blog";
  const setExpanded = () => setExpandedBox(isExpanded ? null : "blog");

  return (
    <ExpandableCard
      index={3}
      id="blog"
      title="Blog 🧑‍💻"
      expanded={isExpanded}
      onToggle={setExpanded}
      collapsedHeight={56}
    >
      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {allPostsData.slice(0, 5).map(({ id, date, title }) => (
          <li key={id} style={{ marginBottom: "0.75em" }}>
            <Typography variant="h6" component="h3" sx={{ fontStyle: "italic" }}>
              <Link href={`/blog/${id}`}>{title}</Link>
            </Typography>
            <Typography variant="body2" color="text.secondary">
              <Date dateString={date} />
            </Typography>
          </li>
        ))}
      </ul>
      <Link href="/blog">
        <Typography variant="caption">All posts</Typography>
      </Link>
    </ExpandableCard>
  );
}
