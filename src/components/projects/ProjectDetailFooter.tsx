import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ProjectItem } from "@/data/projects";

interface ProjectDetailFooterProps {
  relatedProjects: ProjectItem[];
}

export function ProjectDetailFooter({
  relatedProjects,
}: ProjectDetailFooterProps) {
  return (
    <footer className="w-full max-w-4xl mx-auto px-4 sm:px-8 pt-10 pb-28 font-sans">
      <div className="border-t border-black/10 dark:border-white/10 pt-5 mb-10 grid grid-cols-2 items-start gap-3 sm:mb-14 sm:pt-8">
        <Link
          href="/projects"
          className="inline-flex min-h-11 items-center gap-2 break-words text-xs font-mono uppercase tracking-[0.12em] text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-neutral-50 transition-colors"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          <span>All Works</span>
        </Link>

        {relatedProjects[0] && (
          <Link
            href={`/projects/${relatedProjects[0].id}`}
            className="inline-flex min-h-11 items-center justify-end gap-2 break-words text-xs font-mono uppercase tracking-[0.12em] text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-neutral-50 transition-colors"
          >
            <span className="min-w-0 text-right">Next: {relatedProjects[0].title}</span>
            <ArrowRight className="size-3.5 shrink-0" aria-hidden="true" />
          </Link>
        )}
      </div>

      {relatedProjects.length > 0 && (
        <section aria-labelledby="more-projects-heading" className="space-y-6">
          <h2
            id="more-projects-heading"
            className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400"
          >
            More Works
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedProjects.map((item) => (
              <Link
                key={item.id}
                href={`/projects/${item.id}`}
                className="group flex flex-col rounded-xl overflow-hidden border border-black/10 dark:border-white/10 bg-white/40 dark:bg-white/[0.03] hover:border-black/30 dark:hover:border-white/30 transition-colors"
              >
                <div className="relative w-full aspect-[16/10] bg-neutral-950 overflow-hidden">
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 300px"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="flex size-full items-center justify-center bg-neutral-950 px-3 text-center">
                      <span className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-300">
                        {item.title}
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-4 flex flex-col flex-1 space-y-1">
                  <h3 className="text-sm font-medium text-neutral-950 dark:text-neutral-100">
                    {item.title}
                  </h3>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 line-clamp-2 leading-relaxed">
                    {item.tagline}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </footer>
  );
}
