import { Metadata } from "next";
import { TrainWindow } from "@/components/experience/TrainWindow";
import { ExperienceTimeline } from "@/components/experience/ExperienceTimeline";
import { ParallaxPageBackground } from "@/components/ui/ParallaxPageBackground";

export const metadata: Metadata = {
  title: "Software Development Experience | Muhammed Rashid P",
  description:
    "Explore my experience, professional journey, technical skills, and the projects I've worked on using modern web technologies.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <div className="w-full min-h-screen flex justify-center items-start overflow-hidden relative [--bg-primary:#F5F3EE] dark:[--bg-primary:#0A0A0A]">
      {/* Off-white & Black Parallax Floating Background (Light & Dark Modes) */}
      <ParallaxPageBackground />

      <div className="w-full max-w-5xl relative z-10">
        <section className="w-full flex flex-col justify-center items-center py-10">
          <TrainWindow />
          <ExperienceTimeline />
        </section>
      </div>
    </div>
  );
}
