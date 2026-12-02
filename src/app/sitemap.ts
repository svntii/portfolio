import type { MetadataRoute } from "next";
import { getSortedPostsData } from "../../lib/posts";
import { getSortedProjectsData } from "../../lib/projects";
import { photosData } from "@/components/captured/photos";

const base = "https://www.svntiiago.com";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getSortedPostsData() as { id: string; date: string }[];
  const projects = getSortedProjectsData() as { id: string }[];
  return [
    ...["", "/blog", "/project", "/career", "/captured"].map((path) => ({
      url: `${base}${path}`,
    })),
    ...posts.map((post) => ({
      url: `${base}/blog/${post.id}`,
      lastModified: post.date,
    })),
    ...projects.map((project) => ({ url: `${base}/project/${project.id}` })),
    ...photosData.map((photo: { slug: string }) => ({
      url: `${base}/captured/${photo.slug}`,
    })),
  ];
}
