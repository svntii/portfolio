"use client";
import Link from "next/link";
import { Box, Typography, List, ListItem, ListItemText } from "@mui/material";
import { DateShortString } from "../date";
import { motion } from "framer-motion";

export function AllProjects({ allProjectsData }) {
  const title = "My Projects 🧑‍💻";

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
        <div>
          <List dense={true}>
            {allProjectsData.map(({ id, date, end, title }) => (
              <ListItem key={id} disablePadding>
                <ListItemText
                  primary={
                    <Typography
                      variant="h6"
                      component={Link}
                      href={`/project/${id}`}
                    >
                      {title}
                    </Typography>
                  }
                  secondary={`${DateShortString({
                    dateString: date,
                  })} to ${DateShortString({ dateString: end })}`}
                  sx={{ textAlign: "left" }}
                />
              </ListItem>
            ))}
          </List>
        </div>
      </Box>
    </motion.div>
  );
}
