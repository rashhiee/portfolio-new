"use client";

import { WorksWheel, type WorksWheelItem } from "@/components/ui/works-wheel";
import { PhotoGallery } from "@/components/ui/gallery";
import {
  FloatingElement,
  ParallaxFloating,
} from "@/components/ui/parallax-floating";
import { Component as CursorFollowerComponent } from "@/components/ui/cursor-follower";

const WORKS: WorksWheelItem[] = [
  {
    title: "Rate Limiting",
    image: "/images/projects/ratelimiter.jpg",
    href: "#rate-limiting",
  },
  {
    title: "Event Streams",
    image: "/images/projects/taskengine.jpg",
    href: "#event-streams",
  },
  {
    title: "Theme Engine",
    image: "/images/projects/zanpad.jpg",
    href: "#theme-engine",
  },
  {
    title: "Query Tuning",
    image: "/images/projects/autospace.jpg",
    href: "#query-tuning",
  },
  {
    title: "Cloud Scale",
    image: "/images/projects/cloudshield.jpg",
    href: "#cloud-scale",
  },
  {
    title: "WebSockets",
    image: "/images/projects/devpulse.jpg",
    href: "#websockets",
  },
  {
    title: "Zero Downtime",
    image: "/images/projects/shoebox.jpg",
    href: "#zero-downtime",
  },
  {
    title: "Cache Layer",
    image: "/images/projects/paalazhi.jpg",
    href: "#cache-layer",
  },
];

export function GalleryPage() {
  return (
    <main className="overflow-hidden">
      <PhotoGallery />
    </main>
  );
}

export function WorksWheelDemo() {
  return (
    <div className="bg-background text-foreground w-full h-screen">
      <WorksWheel items={WORKS} label="Projects" />
    </div>
  );
}

const symbols = [
  { char: "◈", cls: "left-[6%] top-[12%]", depth: 0.5, size: "text-4xl" },
  { char: "⬡", cls: "left-[28%] top-[30%]", depth: 1.5, size: "text-2xl" },
  { char: "◎", cls: "right-[18%] top-[18%]", depth: 2.5, size: "text-3xl" },
  { char: "◇", cls: "left-[12%] bottom-[22%]", depth: 2, size: "text-2xl" },
  { char: "△", cls: "right-[6%] bottom-[18%]", depth: 1, size: "text-4xl" },
  { char: "□", cls: "right-[38%] bottom-[38%]", depth: 3, size: "text-xl" },
  { char: "⬟", cls: "right-[10%] top-[45%]", depth: 1.8, size: "text-2xl" },
];

export default function ParallaxFloatingSymbols() {
  return (
    <div className="relative mx-auto flex min-h-50 w-full max-w-xl items-center justify-center overflow-hidden rounded-xl bg-muted/20">
      <ParallaxFloating sensitivity={1.5}>
        {symbols.map(({ char, cls, depth, size }) => (
          <FloatingElement className={cls} depth={depth} key={char}>
            <span className={`${size} select-none text-foreground/15`}>
              {char}
            </span>
          </FloatingElement>
        ))}
      </ParallaxFloating>
      <p className="relative z-10 text-center font-medium text-muted-foreground text-sm">
        Cursor drives each symbol at a unique depth
      </p>
    </div>
  );
}

const DemoOne = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center dark:bg-gray-900 bg-gray-100 text-gray-800 dark:text-gray-200 p-8">
      <h1 className="text-4xl font-bold mb-8">Smooth Follower Demo</h1>

      <div className="flex flex-col sm:flex-row gap-6 mt-8">
        <a
          href="#"
          className="px-6 py-3 bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600 transition-colors duration-200"
        >
          Hover over me
        </a>
      </div>

      <CursorFollowerComponent />
    </div>
  );
};

export { DemoOne };
