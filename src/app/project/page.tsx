import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { getSortedProjectsData } from "../../../lib/projects";
import { AllProjects } from "@/components/project/allProjects";

export const metadata: Metadata = pageMeta({
  title: "My Projects 🧑‍💻",
  description:
    "Projects by Santiago Rodriguez, from compilers to computer vision.",
  path: "/project",
  image: "/opengraph-image",
});

export default function ProjectIndex() {
  const allProjectsData = getSortedProjectsData();
  return <AllProjects allProjectsData={allProjectsData} />;
}
