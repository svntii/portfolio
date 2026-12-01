import Link from "next/link";
import Typography from "@mui/material/Typography";
import { Page } from "@/components/layout/page";

export default function NotFound() {
  return (
    <Page title="Page not found" maxWidth={760}>
      <Typography sx={{ mb: 2 }}>
        That page doesn&apos;t exist, or it moved.
      </Typography>
      <Link href="/">Back to home</Link>
    </Page>
  );
}
