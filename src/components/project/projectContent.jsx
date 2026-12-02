import { Box, Typography } from "@mui/material";
import ReactMarkdown from "react-markdown";
import { DateShort } from "../date";
import BackButton from "../home/backButton";
import { Page } from "../layout/page";
import { proseSx, articleSx } from "../layout/prose";
import { anchoredHeadings } from "../layout/anchoredHeading";

export function ProjectContent({ projectData }) {
  return (
    <Page maxWidth={760}>
      <BackButton href="/project" label="All projects" />
      <Box component="article" sx={articleSx}>
        <Typography variant="h3" component="h1" sx={{ mb: 1, fontWeight: 700, letterSpacing: "-0.01em", fontSize: { xs: "2rem", md: "2.75rem" } }}>
          {projectData.title}
        </Typography>
        <Typography variant="subtitle1" sx={{ mb: 3, color: "text.secondary" }}>
          <DateShort dateString={projectData.date} /> to{" "}
          <DateShort dateString={projectData.end} />
        </Typography>
        <Box sx={{ ...proseSx, "& p img": { mr: 1, verticalAlign: "middle" } }}>
          <ReactMarkdown components={anchoredHeadings()}>
            {projectData.markdownContent}
          </ReactMarkdown>
        </Box>
      </Box>
    </Page>
  );
}
