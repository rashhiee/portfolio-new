"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { ProjectDetailModal } from "@/components/projects/ProjectDetailModal";
import StackSpread from "@/components/ui/stack-spread";
import { PROJECTS, getProjectById } from "@/data/projects";

const stackItems = [
  ...PROJECTS.filter((project) => !project.isFeatured),
  ...PROJECTS.filter((project) => project.isFeatured),
].map((project) => ({
  src: project.image,
  title: project.title,
  href: `/projects/${project.id}`,
}));

export function ProjectsClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedProject = getProjectById(searchParams.get("project") ?? "") ?? null;

  return (
    <>
      <div className="relative z-10">
        <StackSpread
          items={stackItems}
          title="Selected Works."
          subtitle="Select a project to see how it was built."
          bgColor="transparent"
        />
      </div>
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => router.replace("/projects", { scroll: false })}
      />
    </>
  );
}
