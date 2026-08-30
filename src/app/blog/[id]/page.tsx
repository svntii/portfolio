import type { Metadata } from "next";
import { getAllPostIds, getPostData } from "../../../../lib/posts";
import { PostContent } from "@/components/blog/postContent";

export const dynamicParams = false;

export async function generateStaticParams() {
  return getAllPostIds().map(({ params }) => ({ id: params.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const postData = (await getPostData(id)) as unknown as { title: string };
  return { title: postData.title };
}

export default async function Post({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const postData = await getPostData(id);
  return <PostContent postData={postData} />;
}
