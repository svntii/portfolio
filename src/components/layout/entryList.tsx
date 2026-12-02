import Link from "next/link";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

// A list of linked entries (posts or projects): each row is one large
// link target with the title and a secondary line.
export function EntryList({
  items,
}: {
  items: { href: string; title: string; secondary: React.ReactNode }[];
}) {
  return (
    <Box component="ul" sx={{ listStyle: "none", p: 0, m: 0 }}>
      {items.map((item) => (
        <Box component="li" key={item.href} className="reveal" sx={{ mb: 1.5 }}>
          <Box
            component={Link}
            href={item.href}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              p: 2,
              borderRadius: 3,
              border: 1,
              borderColor: "rgba(255,255,255,0.1)",
              bgcolor: "rgba(14, 14, 18, 0.72)",
              color: "text.primary",
              textDecoration: "none",
              transition:
                "border-color 0.25s, box-shadow 0.25s, transform 0.25s cubic-bezier(.2,.8,.2,1)",
              "& .entry-arrow": {
                opacity: 0,
                transform: "translateX(-6px)",
                transition: "opacity 0.25s, transform 0.25s",
              },
              "&:hover, &:focus-visible": {
                borderColor: "rgba(179,136,255,0.7)",
                color: "text.primary",
                transform: "translateY(-2px)",
                boxShadow: "0 12px 36px -14px rgba(138,43,226,0.6)",
              },
              "&:hover .entry-arrow, &:focus-visible .entry-arrow": {
                opacity: 1,
                transform: "none",
              },
            }}
          >
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography variant="h6" component="h2">
                {item.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {item.secondary}
              </Typography>
            </Box>
            <ArrowForwardIcon
              className="entry-arrow"
              aria-hidden
              sx={{ color: "primary.main" }}
            />
          </Box>
        </Box>
      ))}
    </Box>
  );
}
