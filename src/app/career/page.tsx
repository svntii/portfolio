import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { CareerContent } from "@/components/career/careerContent";

export const metadata: Metadata = pageMeta({
  title: "My Job Journey 🚀",
  description:
    "Santiago Rodriguez's work history, from Apple and BILL to his first jobs.",
  path: "/career",
  image: "/opengraph-image",
});

export default function Career() {
  return <CareerContent />;
}
