import ProjectsPage, { projectsMetadata } from "@/views/projects/ProjectsPage";

export const metadata = projectsMetadata("en");

export default function Page() {
  return <ProjectsPage lang="en" />;
}
