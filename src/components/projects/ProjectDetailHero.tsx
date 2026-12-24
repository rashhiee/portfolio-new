"use client";

import * as React from "react";
import Image from "next/image";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import type { ProjectItem } from "@/data/projects";

interface ProjectDetailHeroProps {
  project: ProjectItem;
}

const SPLIT_TITLE_MAP: Record<string, [string, string]> = {
  autospace: ["AUTO", "SPACE"],
  souqrima: ["SOUQ", "RIMA"],
  paalazhi: ["PAALAZHI", "OS"],
  flyora: ["FLY", "ORA"],
  shoebox: ["SHOE", "BOX"],
  gulfsouq: ["GULF", "SOUQ"],
  defenseply: ["DEFENSE", "PLY"],
  "rashie-ai-analyzer": ["RASHIE AI", "ANALYZER"],
};

function splitProjectTitle(project: ProjectItem): [string, string] {
  const mapped = SPLIT_TITLE_MAP[project.id];
  if (mapped) return mapped;

  const upper = project.title.toUpperCase().trim();
  const words = upper.split(/\s+/);
  if (words.length >= 2) {
    const mid = Math.ceil(words.length / 2);
    return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
  }
  const mid = Math.ceil(upper.length / 2);
  return [upper.slice(0, mid), upper.slice(mid)];
}

export function ProjectDetailHero({ project }: ProjectDetailHeroProps) {
  const shouldReduceMotion = useReducedMotion();
  const heroRunwayRef = React.useRef<HTMLDivElement>(null);
  const [isExpanded, setIsExpanded] = React.useState(false);
  const [viewport, setViewport] = React.useState({ w: 1280, h: 800 });

  React.useEffect(() => {
    const updateSize = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRunwayRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.35,
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const nextExpanded = latest > 0.72;
    setIsExpanded((prev) => (prev === nextExpanded ? prev : nextExpanded));
  });

  const isMobile = viewport.w < 640;

  // Initial narrow vertical capsule geometry (matching WI [capsule] LD proportions)
  const capsuleW = Math.round(
    Math.min(126, Math.max(60, viewport.w * (isMobile ? 0.145 : 0.085))),
  );
  const capsuleH = Math.round(
    Math.min(284, Math.max(132, viewport.w * (isMobile ? 0.32 : 0.195))),
  );

  // Expanded 16:9 widescreen showcase geometry
  const maxStageW = Math.min(viewport.w - (isMobile ? 32 : 96), 1024);
  const maxStageH = Math.round(viewport.h * 0.72);
  const targetH = Math.min(Math.round(maxStageW * (9 / 16)), maxStageH);
  const targetW = Math.min(maxStageW, Math.round(targetH * (16 / 9)));
  const targetRadius = isMobile ? 16 : 22;

  const portalWidth = useTransform(smoothProgress, [0, 0.85], [capsuleW, targetW]);
  const portalHeight = useTransform(smoothProgress, [0, 0.85], [capsuleH, targetH]);
  const portalRadius = useTransform(
    smoothProgress,
    [0, 0.85],
    [capsuleW / 2, targetRadius],
  );

  const leftWordX = useTransform(smoothProgress, [0, 0.48], [0, -140]);
  const rightWordX = useTransform(smoothProgress, [0, 0.48], [0, 140]);
  const wordsOpacity = useTransform(smoothProgress, [0, 0.4], [1, 0]);
  const captionOpacity = useTransform(smoothProgress, [0, 0.28], [1, 0]);
  const expandedMetaOpacity = useTransform(smoothProgress, [0.7, 0.92], [0, 1]);

  const [leftTitle, rightTitle] = splitProjectTitle(project);

  const handleCapsuleClick = () => {
    if (isExpanded || !heroRunwayRef.current) return;
    const runway = heroRunwayRef.current;
    const targetTop = runway.offsetTop + runway.offsetHeight - window.innerHeight;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  const renderMedia = (showControls: boolean) => {
    if (project.video && showControls) {
      return (
        <video
          src={project.video}
          poster={project.image || undefined}
          autoPlay={!shouldReduceMotion}
          loop
          muted
          playsInline
          controls
          preload={shouldReduceMotion ? "none" : "metadata"}
          className="w-full h-full object-cover"
        />
      );
    }

    if (project.image) {
      return (
        <Image
          src={project.image}
          alt={project.title}
          fill
          priority
          sizes="(max-width: 1024px) 95vw, 1024px"
          className="object-cover object-center"
        />
      );
    }

    return (
      <div className="flex w-full h-full flex-col items-center justify-center gap-2 bg-neutral-950 text-center px-6">
        <span className="font-mono text-xs sm:text-sm tracking-[0.2em] uppercase text-neutral-300">
          {project.title}
        </span>
      </div>
    );
  };

  if (shouldReduceMotion) {
    return (
      <header className="w-full max-w-5xl mx-auto px-4 sm:px-8 pt-20 pb-12 font-sans">
        <div className="flex items-center justify-center gap-4 sm:gap-7 mb-10">
          <span className="text-[clamp(1.35rem,5.4vw,4.75rem)] font-bold tracking-[-0.03em] leading-none text-neutral-950 dark:text-neutral-50 select-none">
            {leftTitle}
          </span>
          <div
            className="relative overflow-hidden bg-neutral-950 border border-black/10 dark:border-white/15 shrink-0"
            style={{
              width: capsuleW,
              height: capsuleH,
              borderRadius: capsuleW / 2,
            }}
          >
            {renderMedia(false)}
          </div>
          <span className="text-[clamp(1.35rem,5.4vw,4.75rem)] font-bold tracking-[-0.03em] leading-none text-neutral-950 dark:text-neutral-50 select-none">
            {rightTitle}
          </span>
        </div>

        <p className="text-center font-mono text-xs sm:text-sm tracking-wide text-neutral-600 dark:text-neutral-400 mb-10">
          {project.tagline}
        </p>

        <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-black/10 dark:border-white/15 bg-neutral-950">
          {renderMedia(true)}
        </div>
      </header>
    );
  }

  return (
    <header ref={heroRunwayRef} className="relative w-full h-[185vh] font-sans">
      <div className="sticky top-0 h-dvh w-full flex flex-col items-center justify-center overflow-hidden px-4 sm:px-8">
        {/* Split Title + Center Capsule Portal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex items-center justify-center w-full"
        >
          {/* Left Word Half (flex-1 min-w-0 keeps center capsule locked to viewport center) */}
          <motion.div
            style={{ x: leftWordX, opacity: wordsOpacity }}
            className="pointer-events-none select-none flex-1 min-w-0 flex justify-end pr-3 sm:pr-6 md:pr-8"
          >
            <span className="block text-[clamp(1.35rem,5.4vw,5.1rem)] font-bold tracking-[-0.035em] leading-none text-neutral-950 dark:text-neutral-50 whitespace-nowrap">
              {leftTitle}
            </span>
          </motion.div>

          {/* Center Capsule Portal -> Expands smoothly into Widescreen Media */}
          <motion.div
            onClick={handleCapsuleClick}
            role={isExpanded ? undefined : "button"}
            tabIndex={isExpanded ? undefined : 0}
            aria-label={isExpanded ? undefined : `Expand ${project.title} preview`}
            onKeyDown={(e) => {
              if (!isExpanded && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                handleCapsuleClick();
              }
            }}
            style={{
              width: portalWidth,
              height: portalHeight,
              borderRadius: portalRadius,
            }}
            className={`relative shrink-0 overflow-hidden bg-neutral-950 border border-black/10 dark:border-white/15 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.45)] dark:shadow-[0_28px_80px_-20px_rgba(0,0,0,0.85)] ${
              isExpanded ? "" : "cursor-pointer"
            }`}
          >
            {renderMedia(isExpanded)}
          </motion.div>

          {/* Right Word Half */}
          <motion.div
            style={{ x: rightWordX, opacity: wordsOpacity }}
            className="pointer-events-none select-none flex-1 min-w-0 flex justify-start pl-3 sm:pl-6 md:pl-8"
          >
            <span className="block text-[clamp(1.35rem,5.4vw,5.1rem)] font-bold tracking-[-0.035em] leading-none text-neutral-950 dark:text-neutral-50 whitespace-nowrap">
              {rightTitle}
            </span>
          </motion.div>
        </motion.div>

        {/* Minimal Tagline + Scroll Indicator (fades cleanly as portal expands) */}
        <motion.div
          style={{ opacity: captionOpacity }}
          className="pointer-events-none absolute bottom-20 sm:bottom-24 inset-x-0 flex flex-col items-center gap-2 px-4 text-center"
        >
          <p className="font-mono text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
            {project.tagline}
          </p>
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-neutral-400 dark:text-neutral-500">
            Scroll
          </span>
        </motion.div>

        {/* Subtle Title Caption once expanded */}
        <motion.div
          style={{ opacity: expandedMetaOpacity }}
          className="pointer-events-none mt-4 flex items-center justify-between w-full max-w-[1024px] px-1 text-xs font-mono text-neutral-500 dark:text-neutral-400"
        >
          <span className="uppercase tracking-[0.18em] text-neutral-900 dark:text-neutral-100 font-medium">
            {project.title}
          </span>
          <span>{project.tag}</span>
        </motion.div>
      </div>
    </header>
  );
}
