"use client";
import { Box, Typography } from "@mui/material";
import { CareerTimeline } from "./careerTimeline";
import { motion } from "framer-motion";

export function CareerContent() {
  const title = "My Job Journey 🚀";
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Box sx={{ padding: "3em", background: "background.paper" }}>
        <Typography
          variant="h4"
          component="div"
          sx={{ flexGrow: 1, marginBottom: 2 }}
        >
          {title}
        </Typography>
        <CareerTimeline />
      </Box>
    </motion.div>
  );
}
