import { Suspense } from "react";
import type { Metadata } from "next";
import { ProjectsClient } from "@/components/projects/ProjectsClient";

export const metadata: Metadata = {
  title: "Selected Works | Muhammed Rashid",
  description:
    "Explore full-stack platforms, distributed microservices, and high-concurrency systems engineered by Muhammed Rashid.",
};

export default function ProjectsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-dvh w-full items-center justify-center bg-neutral-100 dark:bg-neutral-950">
          <div className="text-sm font-mono text-[var(--fg-muted)] animate-pulse">
            Loading Projects...
          </div>
        </div>
      }
    >
      <ProjectsClient />
    </Suspense>
  );
}
