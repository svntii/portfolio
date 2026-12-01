import { Box, Typography } from "@mui/material";
import ReactMarkdown from "react-markdown";
import { DateShort } from "../date";
import BackButton from "../home/backButton";
import { Page } from "../layout/page";
import { proseSx } from "../layout/prose";

export function ProjectContent({ projectData }) {
  return (
    <Page maxWidth={760}>
      <BackButton href="/project" label="All projects" />
      <article>
        <Typography variant="h3" component="h1" sx={{ mb: 1, fontSize: { xs: "2rem", md: "2.75rem" } }}>
          {projectData.title}
        </Typography>
        <Typography variant="subtitle1" sx={{ mb: 3, color: "text.secondary" }}>
          <DateShort dateString={projectData.date} /> to{" "}
          <DateShort dateString={projectData.end} />
        </Typography>
        <Box sx={{ ...proseSx, "& p img": { mr: 1, verticalAlign: "middle" } }}>
          <ReactMarkdown>{projectData.markdownContent}</ReactMarkdown>
        </Box>
      </article>
    </Page>
  );
}
