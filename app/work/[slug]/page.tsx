import type { Metadata } from "next";
import { PROJECTS, getProject } from "@/lib/mock-projects";
import { Workspace } from "@/components/workspace/Workspace";

export const metadata: Metadata = {
  title: "Editor",
  description: "Ruang kerja Frogdev.",
};

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export default async function WorkspacePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);

  return <Workspace slug={slug} name={project.name} framework={project.framework} />;
}
