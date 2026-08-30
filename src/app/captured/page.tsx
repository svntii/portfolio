import type { Metadata } from "next";
import { CapturedContent } from "@/components/captured/capturedContent";

export const metadata: Metadata = {
  title: "captured 📸",
};

export default function Captured() {
  return <CapturedContent />;
}
