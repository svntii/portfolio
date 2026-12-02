import { ogCard, ogContentType, ogSize } from "@/lib/og";

export const alt = "Santiago Rodriguez, software engineer in New York City";
export const size = ogSize;
export const contentType = ogContentType;
export const dynamic = "force-static";

export default function Image() {
  return ogCard({
    kicker: "Software engineer · New York City",
    title: "Santiago Rodriguez",
    subtitle: "Projects, writing, career and photos",
  });
}
