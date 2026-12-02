import type { Metadata } from "next";
import { getAllPostIds, getPostData } from "../../../../lib/posts";
import { PostContent } from "@/components/blog/postContent";
import { pageMeta } from "@/lib/meta";
import { excerpt } from "@/lib/format";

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
  const postData = (await getPostData(id)) as unknown as {
    title: string;
    markdownContent: string;
  };
  return pageMeta({
    title: postData.title,
    description: excerpt(postData.markdownContent),
    path: `/blog/${id}`,
    type: "article",
  });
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
