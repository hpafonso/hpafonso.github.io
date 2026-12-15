import ProjectsPage, { projectsMetadata } from "@/views/projects/ProjectsPage";

export const metadata = projectsMetadata("pt");

export default function Page() {
  return <ProjectsPage lang="pt" />;
}
