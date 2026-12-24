import { Suspense } from "react";
import type { Metadata } from "next";
import { ProjectsClient } from "@/components/projects/ProjectsClient";
import { ParallaxPageBackground } from "@/components/ui/ParallaxPageBackground";

export const metadata: Metadata = {
  title: "Web & App Development Projects | Muhammed Rashid P",
  description:
    "Explore full-stack platforms, distributed microservices, and high-concurrency systems engineered by Muhammed Rashid.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <div className="relative min-h-dvh w-full [--bg-primary:#F5F3EE] dark:[--bg-primary:#0A0A0A]">
      <ParallaxPageBackground />
      <Suspense
        fallback={
          <div className="relative z-10 flex h-dvh w-full items-center justify-center">
            <div className="text-sm font-mono text-[var(--fg-muted)] animate-pulse">
              Loading Projects...
            </div>
          </div>
        }
      >
        <ProjectsClient />
      </Suspense>
    </div>
  );
}
