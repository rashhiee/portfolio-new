import type { Metadata } from "next";
import { PhotoGallery } from "@/components/ui/gallery";
import { ParallaxPageBackground } from "@/components/ui/ParallaxPageBackground";

export const metadata: Metadata = {
  title: "Engineering Insights & Articles | Muhammed Rashid",
  description:
    "Technical deep dives into microservices, high-concurrency systems, full-stack architecture, and production deployments by Muhammed Rashid.",
};

export default function BlogsPage() {
  return (
    <div className="w-full min-h-screen overflow-hidden pb-20 font-sans relative [--bg-primary:#F5F3EE] dark:[--bg-primary:#0A0A0A]">
      {/* Off-white & Black Parallax Floating Background (Light & Dark Modes) */}
      <ParallaxPageBackground />

      <div className="relative z-10 w-full">
        <PhotoGallery />
      </div>
    </div>
  );
}
