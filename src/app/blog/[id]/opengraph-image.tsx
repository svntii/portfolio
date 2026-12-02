import { getAllPostIds, getPostData } from "../../../../lib/posts";
import { formatDate, ogCard, ogContentType, ogSize } from "@/lib/og";

export const alt = "Blog post by Santiago Rodriguez";
export const size = ogSize;
export const contentType = ogContentType;
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPostIds().map(({ params }) => ({ id: params.id }));
}

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = (await getPostData(id)) as unknown as { title: string; date: string };
  return ogCard({ kicker: "Blog", title: post.title, subtitle: formatDate(post.date) });
}
