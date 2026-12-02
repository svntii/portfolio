import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import XIcon from "@mui/icons-material/X";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LinkIcon from "@mui/icons-material/Link";
import { ExpandableCard } from "./expandableCard";

interface ProfilePage {
  name: string;
  title: string;
  description: string;
  interests: string[];
  socials: string[];
  expandedBox: string | null;
  setExpandedBox: (value: string | null) => void;
}

export function Profile({
  name,
  title,
  description,
  interests,
  socials,
  expandedBox,
  setExpandedBox,
}: ProfilePage) {
  const toggle = (key: string) => () =>
    setExpandedBox(expandedBox === key ? null : key);

  return (
    <>
      <ExpandableCard
        index={0}
        id="bio"
        heading={
          <>
            <Typography
              variant="h4"
              component="h1"
              className="gradient-text"
              sx={{
                fontWeight: 700,
                letterSpacing: "-0.02em",
                fontSize: { xs: "2.1rem", sm: "2.5rem" },
              }}
            >
              {name}
            </Typography>
            <Typography
              variant="body1"
              sx={{ fontStyle: "italic", color: "text.secondary" }}
            >
              {title}
            </Typography>
          </>
        }
        expanded={expandedBox === "bio"}
        onToggle={toggle("bio")}
        collapsedHeight={48}
      >
        {description.split(/\n{2,}/).map((paragraph, i) => (
          <Typography
            key={i}
            variant="body2"
            sx={{ lineHeight: 1.7, mt: i ? 1.25 : 0 }}
          >
            {paragraph}
          </Typography>
        ))}
      </ExpandableCard>

      <ExpandableCard
        index={1}
        id="interests"
        title="Interests 🧠"
        expanded={expandedBox === "interests"}
        onToggle={toggle("interests")}
        collapsedHeight={40}
      >
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
          {interests.map((interest) => (
            <Chip
              key={interest}
              label={interest}
              variant="outlined"
              size="small"
              sx={{
                borderColor: "rgba(179,136,255,0.45)",
                bgcolor: "rgba(138,43,226,0.12)",
              }}
            />
          ))}
        </Box>
      </ExpandableCard>

      <ExpandableCard
        index={2}
        id="socials"
        title="Socials 📱"
        expanded={expandedBox === "socials"}
        onToggle={toggle("socials")}
        collapsedHeight={56}
      >
        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
          {socials.map((social) => {
            const { Icon, label } = socialMeta(social);
            return (
              <IconButton
                key={social}
                component="a"
                href={socialHref(social)}
                target={isEmail(social) ? undefined : "_blank"}
                rel={isEmail(social) ? undefined : "noopener noreferrer"}
                aria-label={label}
                title={label}
                sx={{
                  border: 1,
                  borderColor: "rgba(255,255,255,0.12)",
                  color: "text.primary",
                  transition: "transform 0.2s, border-color 0.2s, color 0.2s",
                  "&:hover": {
                    color: "primary.main",
                    borderColor: "primary.main",
                    transform: "translateY(-2px)",
                    bgcolor: "rgba(138,43,226,0.12)",
                  },
                }}
              >
                <Icon />
              </IconButton>
            );
          })}
        </Box>
        <Box sx={{ mt: 1.5 }}>
          {socials.map((social) => (
            <Typography key={social} variant="body2" sx={{ lineHeight: 1.9 }}>
              <a
                href={socialHref(social)}
                target={isEmail(social) ? undefined : "_blank"}
                rel={isEmail(social) ? undefined : "noopener noreferrer"}
              >
                {social}
              </a>
            </Typography>
          ))}
        </Box>
      </ExpandableCard>
    </>
  );
}

function isEmail(value: string) {
  return value.includes("@") && !value.includes("/");
}

function socialHref(value: string) {
  return isEmail(value) ? `mailto:${value}` : `https://${value}`;
}

function socialMeta(value: string) {
  if (isEmail(value)) return { Icon: EmailOutlinedIcon, label: "Email" };
  if (value.includes("github.com")) return { Icon: GitHubIcon, label: "GitHub" };
  if (value.includes("linkedin.com")) return { Icon: LinkedInIcon, label: "LinkedIn" };
  if (value.includes("x.com") || value.includes("twitter.com"))
    return { Icon: XIcon, label: "X" };
  return { Icon: LinkIcon, label: value };
}
