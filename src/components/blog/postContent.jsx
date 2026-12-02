import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import ReactMarkdown from "react-markdown";
import Image from "next/image";
import Date from "../date";
import BackButton from "../home/backButton";
import { Page } from "../layout/page";
import { proseSx } from "../layout/prose";
import { ReadingProgress } from "./readingProgress";

export function PostContent({ postData }) {
  return (
    <Page maxWidth={760}>
      <ReadingProgress />
      <BackButton href="/blog" label="All posts" />
      <article>
        <Typography variant="h3" component="h1" sx={{ mb: 1, fontSize: { xs: "2rem", md: "2.75rem" } }}>
          {postData.title}
        </Typography>
        <Typography variant="subtitle1" sx={{ mb: 3, color: "text.secondary" }}>
          <Date dateString={postData.date} />
        </Typography>
        <Box sx={proseSx}>
          <ReactMarkdown components={{ img: CustomImage }}>
            {postData.markdownContent}
          </ReactMarkdown>
        </Box>
      </article>
    </Page>
  );
}

const CustomImage = ({ src, alt }) => {
  return (
    <span style={{ display: "block", textAlign: "center" }}>
      <Image
        src={src}
        alt={alt ?? ""}
        width={700}
        height={475}
        sizes="(max-width: 760px) 100vw, 700px"
        style={{ width: "100%", maxWidth: "100%", height: "auto" }}
      />
    </span>
  );
};
