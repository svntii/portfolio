import { getAllProjectIds, getProjectData } from "../../../../lib/projects";
import { formatDate, ogCard, ogContentType, ogSize } from "@/lib/og";

export const alt = "Project by Santiago Rodriguez";
export const size = ogSize;
export const contentType = ogContentType;
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllProjectIds().map(({ params }) => ({ id: params.id }));
}

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = (await getProjectData(id)) as unknown as {
    title: string;
    date: string;
    end?: string;
  };
  const span = project.end
    ? `${formatDate(project.date, false)} to ${formatDate(project.end, false)}`
    : formatDate(project.date, false);
  return ogCard({ kicker: "Project", title: project.title, subtitle: span });
}
