import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getAllProjectSlugs,
  getProjectById,
  getRelatedProjects,
} from "@/data/projects";
import { ProjectDetailHero } from "@/components/projects/ProjectDetailHero";
import { ProjectDetailContent } from "@/components/projects/ProjectDetailContent";
import { ProjectDetailFooter } from "@/components/projects/ProjectDetailFooter";
import { ParallaxPageBackground } from "@/components/ui/ParallaxPageBackground";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectById(slug);

  if (!project) {
    return {
      title: "Project Not Found | Muhammed Rashid",
      description: "The requested project could not be found.",
    };
  }

  return {
    title: `${project.title} | Muhammed Rashid`,
    description: project.description,
    alternates: { canonical: `/projects/${project.id}` },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectById(slug);

  if (!project) {
    notFound();
  }

  const related = getRelatedProjects(project.id, 3);

  return (
    <div className="w-full min-h-screen font-sans relative [--bg-primary:#F5F3EE] dark:[--bg-primary:#0A0A0A]">
      {/* Off-white & Black Parallax Floating Background (Light & Dark Modes) */}
      <ParallaxPageBackground />

      <div className="relative z-10 w-full">
        <ProjectDetailHero project={project} />
        <ProjectDetailContent project={project} />
        <ProjectDetailFooter relatedProjects={related} />
      </div>
    </div>
  );
}
