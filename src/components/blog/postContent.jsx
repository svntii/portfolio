"use client";
import { BlogLayout } from "./blogLayout";
import Date from "../date";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import BackButton from "../home/backButton";
import Grid from "@mui/material/Grid";
import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import Image from "next/image";

export function PostContent({ postData }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <BlogLayout>
        <Box sx={{ padding: "3em", background: "background.paper" }}>
          <Grid container spacing={2}>
            <Grid size={1}>
              <BackButton />
            </Grid>
            <Grid size={11}>
              <article>
                <Typography variant="h4" sx={{ marginBottom: "1em" }}>
                  {postData.title}
                </Typography>
                <Typography
                  variant="subtitle1"
                  sx={{ marginBottom: "1em", color: "gray" }}
                >
                  <Date dateString={postData.date} />
                </Typography>

                <ReactMarkdown
                  components={{
                    img: CustomImage,
                  }}
                >
                  {postData.markdownContent}
                </ReactMarkdown>
              </article>
            </Grid>
          </Grid>
        </Box>
      </BlogLayout>
    </motion.div>
  );
}

const CustomImage = ({ src, alt }) => {
  return (
    <div style={{ textAlign: "center" }}>
      <Image
        src={src}
        alt={alt}
        width={700}
        height={475}
        sizes="(max-width: 700px) 100vw, 700px"
        style={{ width: "100%", maxWidth: "100%", height: "auto" }}
      />
    </div>
  );
};
