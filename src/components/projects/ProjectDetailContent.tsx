import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import type { ProjectItem } from "@/data/projects";

interface ProjectDetailContentProps {
  project: ProjectItem;
}

export function ProjectDetailContent({ project }: ProjectDetailContentProps) {
  const hasLiveUrl = Boolean(project.liveUrl && project.liveUrl !== "[ADD LINK]");
  const hasGithubUrl = Boolean(project.githubUrl && project.githubUrl !== "[ADD LINK]");

  return (
    <article className="w-full max-w-4xl mx-auto px-4 sm:px-8 pt-6 pb-8 font-sans text-neutral-900 dark:text-neutral-100 space-y-10 [overflow-wrap:anywhere] sm:space-y-16">
      {/* Overview + Actions */}
      <section className="space-y-8">
        <p className="text-lg sm:text-2xl leading-[1.55] font-normal tracking-tight text-neutral-900 dark:text-neutral-100">
          {project.description}
        </p>

        {(hasLiveUrl || hasGithubUrl) && (
          <div className="flex flex-wrap items-center gap-3">
            {hasLiveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-neutral-950 text-white dark:bg-neutral-100 dark:text-neutral-950 px-5 py-2.5 text-xs font-mono font-medium tracking-wide hover:opacity-85 transition-opacity"
              >
                <span>Visit Live</span>
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            )}
            {hasGithubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-black/15 dark:border-white/20 px-5 py-2.5 text-xs font-mono font-medium tracking-wide text-neutral-900 dark:text-neutral-100 hover:border-black/40 dark:hover:border-white/50 transition-colors"
              >
                <GithubIcon className="size-3.5" />
                <span>Source Code</span>
              </a>
            )}
          </div>
        )}
      </section>

      {/* Specs Strip */}
      {project.systemMetrics && project.systemMetrics.length > 0 && (
        <section className="border-y border-black/10 dark:border-white/10 py-6 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {project.systemMetrics.map((metric, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
                {metric.label}
              </div>
              <div className="text-sm font-medium text-neutral-950 dark:text-neutral-50">
                {metric.value}
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Architecture */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
        <div className="md:col-span-4">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
            Architecture
          </h2>
        </div>

        <div className="md:col-span-8 space-y-6">
          <p className="text-base sm:text-lg font-medium tracking-tight text-neutral-950 dark:text-neutral-50">
            {project.architecture}
          </p>

          {project.services && project.services.length > 0 && (
            <div className="space-y-2.5 pt-2">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-500 dark:text-neutral-400">
                Modules &amp; Services
              </div>
              <div className="flex flex-wrap gap-2">
                {project.services.map((service) => (
                  <span
                    key={service}
                    className="rounded-full border border-black/12 dark:border-white/15 px-3.5 py-1 text-xs font-mono text-neutral-800 dark:text-neutral-200"
                  >
                    {service}
                  </span>
                ))}
              </div>
            </div>
          )}

          {project.dataLayer && project.dataLayer.length > 0 && (
            <div className="space-y-2 pt-2">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-500 dark:text-neutral-400">
                Data Layer
              </div>
              <ul className="divide-y divide-black/[0.07] dark:divide-white/[0.08] text-sm font-mono text-neutral-800 dark:text-neutral-200">
                {project.dataLayer.map((layer, idx) => (
                  <li key={idx} className="py-2.5">
                    {layer}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Engineering Highlights */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 border-t border-black/10 dark:border-white/10 pt-12">
        <div className="md:col-span-4">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
            Implementation
          </h2>
        </div>

        <ol className="md:col-span-8 divide-y divide-black/[0.08] dark:divide-white/[0.08]">
          {project.highlights.map((highlight, idx) => (
            <li
              key={idx}
              className="py-4 first:pt-0 flex items-baseline gap-5 text-sm sm:text-base leading-relaxed text-neutral-700 dark:text-neutral-300"
            >
              <span className="font-mono text-xs text-neutral-400 dark:text-neutral-500 shrink-0 tabular-nums">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span>{highlight}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Tech Stack */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 border-t border-black/10 dark:border-white/10 pt-12">
        <div className="md:col-span-4">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
            Stack
          </h2>
        </div>

        <div className="md:col-span-8 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-black/12 dark:border-white/15 px-3.5 py-1.5 text-xs font-mono text-neutral-800 dark:text-neutral-200"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>
    </article>
  );
}
