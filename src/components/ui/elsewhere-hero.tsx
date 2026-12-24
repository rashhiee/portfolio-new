"use client";

import { Pause, Play } from "lucide-react";
import { useTheme } from "next-themes";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import styles from "./elsewhere-hero.module.css";

const PORTRAIT_QUERY = "(max-aspect-ratio: 4/5)";
const UHD_QUERY = [
  "(min-width: 1921px)",
  "(min-width: 1440px) and (min-resolution: 1.5dppx)",
  "(min-width: 1024px) and (min-resolution: 2dppx)",
].join(", ");
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

// Original Elsewhere footage supplied with @gughigug's 21st.dev component.
// The mobile files are center crops of the same video frames.
const SCENES = {
  day: "/images/elsewhere/day",
  night: "/images/elsewhere/night",
};

function useMediaMatch(query: string) {
  const subscribe = useCallback((notify: () => void) => {
    const media = window.matchMedia(query);
    media.addEventListener("change", notify);
    return () => media.removeEventListener("change", notify);
  }, [query]);

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    // Render the same poster on the server and during initial hydration.
    () => null,
  );
}

function SceneVideo({ src, paused }: { src: string; paused: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const syncPlayback = () => {
      if (paused || document.hidden) {
        video.pause();
        return;
      }
      void video.play().catch(() => {
        // The still scene covers browsers that decline autoplay.
      });
    };

    syncPlayback();
    document.addEventListener("visibilitychange", syncPlayback);
    return () => document.removeEventListener("visibilitychange", syncPlayback);
  }, [paused]);

  return (
    <video
      ref={videoRef}
      src={src}
      muted
      loop
      playsInline
      preload={paused ? "none" : "metadata"}
      onPlaying={() => setPlaying(true)}
      onError={() => setPlaying(false)}
      className={`${styles.video} absolute inset-0 size-full object-cover transition-opacity duration-500 ${playing ? "opacity-100" : "opacity-0"}`}
    />
  );
}

export function ElsewhereHero({ children }: { children: ReactNode }) {
  const { resolvedTheme } = useTheme();
  const portrait = useMediaMatch(PORTRAIT_QUERY);
  const ultraHD = useMediaMatch(UHD_QUERY);
  const reducedMotion = useMediaMatch(REDUCED_MOTION_QUERY);
  const [paused, setPaused] = useState(false);
  const suffix = portrait ? "-mobile" : ultraHD ? "-4k" : "";

  return (
    <section className="relative isolate flex min-h-svh w-full items-start overflow-hidden bg-[#0a0d08] text-white sm:min-h-dvh">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className={`${styles.scene} ${styles.day}`}>
          {resolvedTheme === "light" && reducedMotion === false && (
            <SceneVideo key={suffix} src={`${SCENES.day}${suffix}.mp4`} paused={paused} />
          )}
        </div>
        <div className={`${styles.scene} ${styles.night} opacity-0 transition-opacity duration-[1200ms] motion-reduce:transition-none dark:opacity-100`}>
          {resolvedTheme === "dark" && reducedMotion === false && (
            <SceneVideo key={suffix} src={`${SCENES.night}${suffix}.mp4`} paused={paused} />
          )}
        </div>
        <div className={styles.shade} />
      </div>

      {children}

      <button
        type="button"
        aria-label={paused ? "Resume background animation" : "Pause background animation"}
        onClick={() => setPaused((value) => !value)}
        className="absolute bottom-[calc(4.25rem+env(safe-area-inset-bottom))] left-4 z-20 inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/45 bg-black/55 text-white backdrop-blur-sm hover:bg-black/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:hidden sm:left-6"
      >
        {paused ? <Play aria-hidden="true" className="size-4" /> : <Pause aria-hidden="true" className="size-4" />}
      </button>
    </section>
  );
}
