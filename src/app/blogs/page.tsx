import type { Metadata } from "next";
import { PhotoGallery } from "@/components/ui/gallery";
import { ParallaxPageBackground } from "@/components/ui/ParallaxPageBackground";

export const metadata: Metadata = {
  title: "Web Development & Freelance Guides | Muhammed Rashid P",
  description:
    "Freelance web and app development advice for Malappuram businesses, plus practical articles on e-commerce, web apps, and software engineering.",
  alternates: { canonical: "/blogs" },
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
