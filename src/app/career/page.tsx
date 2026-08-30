import type { Metadata } from "next";
import { CareerContent } from "@/components/career/careerContent";

export const metadata: Metadata = {
  title: "My Job Journey 🚀",
};

export default function Career() {
  return <CareerContent />;
}
