import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { CapturedContent } from "@/components/captured/capturedContent";

export const metadata: Metadata = pageMeta({
  title: "captured 📸",
  description:
    "A photo gallery from Santiago Rodriguez.",
  path: "/captured",
  image: "/opengraph-image",
});

export default function Captured() {
  return <CapturedContent />;
}
