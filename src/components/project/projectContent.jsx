"use client";
import { Box, Typography, Grid } from "@mui/material";
import { DateShort } from "../date";
import BackButton from "../home/backButton";
import { motion } from "framer-motion";

export function ProjectContent({ projectData }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Box>
        <Box sx={{ padding: "3em", background: "background.paper" }}>
          <Grid container spacing={2}>
            <Grid size={1}>
              <BackButton />
            </Grid>
            <Grid size={11}>
              <article>
                <Typography variant="h4" sx={{ marginBottom: "1em" }}>
                  {projectData.title}
                </Typography>
                <Typography
                  variant="subtitle1"
                  sx={{ marginBottom: "1em", color: "gray" }}
                >
                  <DateShort dateString={projectData.date} /> to{" "}
                  <DateShort dateString={projectData.end} />
                </Typography>
                <div
                  dangerouslySetInnerHTML={{ __html: projectData.contentHtml }}
                />
              </article>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </motion.div>
  );
}
