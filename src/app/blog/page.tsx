import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { getSortedPostsData } from "../../../lib/posts";
import { AllBlogs } from "@/components/blog/allBlogs";

export const metadata: Metadata = pageMeta({
  title: "All Posts 📑",
  description:
    "Blog posts by Santiago Rodriguez.",
  path: "/blog",
  image: "/opengraph-image",
});

export default function BlogIndex() {
  const allPostsData = getSortedPostsData() as {
    id: string;
    date: string;
    title: string;
  }[];
  return <AllBlogs allPostsData={allPostsData} />;
}
