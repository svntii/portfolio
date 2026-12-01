import Link from "next/link";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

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
        <Box component="li" key={item.href} sx={{ mb: 1.5 }}>
          <Box
            component={Link}
            href={item.href}
            sx={{
              display: "block",
              p: 2,
              borderRadius: 2,
              border: 1,
              borderColor: "divider",
              bgcolor: "background.paper",
              color: "text.primary",
              textDecoration: "none",
              transition: "border-color 0.2s",
              "&:hover": { borderColor: "primary.main", color: "text.primary" },
            }}
          >
            <Typography variant="h6" component="h2">
              {item.title}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {item.secondary}
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );
}
