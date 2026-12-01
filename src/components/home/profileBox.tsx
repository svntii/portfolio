import Typography from "@mui/material/Typography";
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
        heading={
          <>
            <Typography variant="h4" component="h1">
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
        <Typography variant="body2">{description}</Typography>
      </ExpandableCard>

      <ExpandableCard
        title="Interests 🧠"
        expanded={expandedBox === "interests"}
        onToggle={toggle("interests")}
        collapsedHeight={24}
      >
        {interests.map((interest) => (
          <Typography key={interest} variant="body2">
            {interest}
          </Typography>
        ))}
      </ExpandableCard>

      <ExpandableCard
        title="Socials 📱"
        expanded={expandedBox === "socials"}
        onToggle={toggle("socials")}
        collapsedHeight={24}
      >
        {socials.map((social) => (
          <Typography key={social} variant="body2">
            <a
              href={socialHref(social)}
              target={isEmail(social) ? undefined : "_blank"}
              rel={isEmail(social) ? undefined : "noopener noreferrer"}
            >
              {social}
            </a>
          </Typography>
        ))}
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
