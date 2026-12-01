import type { Metadata } from "next";
import { getSortedPostsData } from "../../lib/posts";
import { HomeContent } from "@/components/home/homeContent";

export const metadata: Metadata = {
  title: { absolute: "Santiago Rodriguez | svntiiago.com" },
};

export default function Home() {
  const allPostsData = getSortedPostsData() as {
    id: string;
    date: string;
    title: string;
  }[];
  return <HomeContent allPostsData={allPostsData} />;
}
