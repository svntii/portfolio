import type { Metadata } from "next";
import { getSortedPostsData } from "../../../lib/posts";
import { AllBlogs } from "@/components/blog/allBlogs";

export const metadata: Metadata = {
  title: "All Posts 📑",
};

export default function BlogIndex() {
  const allPostsData = getSortedPostsData() as {
    id: string;
    date: string;
    title: string;
  }[];
  return <AllBlogs allPostsData={allPostsData} />;
}
