import type { Metadata } from "next";
import { getSortedProjectsData } from "../../../lib/projects";
import { AllProjects } from "@/components/project/allProjects";

export const metadata: Metadata = {
  title: "My Projects 🧑‍💻",
};

export default function ProjectIndex() {
  const allProjectsData = getSortedProjectsData();
  return <AllProjects allProjectsData={allProjectsData} />;
}
