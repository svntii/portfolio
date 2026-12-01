import Link from "next/link";
import Button from "@mui/material/Button";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";

// A plain link back to the list page. Unlike router.back(), it works
// when someone lands on a post directly from a shared link.
const BackButton = ({ href, label }) => (
  <Button
    component={Link}
    href={href}
    startIcon={<ArrowBackIosNewIcon fontSize="small" />}
    sx={{ mb: 2, ml: -1 }}
  >
    {label}
  </Button>
);

export default BackButton;
