import type { Metadata } from "next";
import { getAllProjectIds, getProjectData } from "../../../../lib/projects";
import { ProjectContent } from "@/components/project/projectContent";
import { pageMeta } from "@/lib/meta";
import { excerpt } from "@/lib/format";

export const dynamicParams = false;

export async function generateStaticParams() {
  return getAllProjectIds().map(({ params }) => ({ id: params.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const projectData = (await getProjectData(id)) as unknown as {
    title: string;
    markdownContent: string;
  };
  return pageMeta({
    title: projectData.title,
    description: excerpt(projectData.markdownContent),
    path: `/project/${id}`,
    type: "article",
  });
}

export default async function Project({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const projectData = await getProjectData(id);
  return <ProjectContent projectData={projectData} />;
}
