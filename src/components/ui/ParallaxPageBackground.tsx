"use client";

import * as React from "react";
import {
  FloatingElement,
  ParallaxFloating,
} from "@/components/ui/parallax-floating";
import { cn } from "@/lib/utils";

interface ParallaxPageBackgroundProps {
  className?: string;
}

const FLOATING_SYMBOLS = [
  { char: "◈", cls: "left-[6%] top-[12%]", depth: 0.9, size: "text-2xl sm:text-3xl" },
  { char: "⬡", cls: "left-[26%] top-[28%]", depth: 2.0, size: "text-lg sm:text-xl" },
  { char: "◎", cls: "right-[18%] top-[16%]", depth: 2.8, size: "text-xl sm:text-2xl" },
  { char: "◇", cls: "left-[12%] bottom-[22%]", depth: 2.2, size: "text-lg sm:text-xl" },
  { char: "△", cls: "right-[7%] bottom-[18%]", depth: 1.2, size: "text-2xl sm:text-3xl" },
  { char: "□", cls: "right-[38%] bottom-[36%]", depth: 3.2, size: "text-base sm:text-lg" },
  { char: "⬟", cls: "right-[10%] top-[44%]", depth: 2.1, size: "text-lg sm:text-xl" },
  { char: "○", cls: "left-[16%] top-[42%]", depth: 2.6, size: "text-sm sm:text-base" },
  { char: "✦", cls: "left-[42%] top-[10%]", depth: 1.6, size: "text-sm sm:text-base" },
  { char: "▽", cls: "left-[8%] top-[62%]", depth: 1.4, size: "text-base sm:text-lg" },
  { char: "⬣", cls: "right-[28%] top-[64%]", depth: 2.9, size: "text-sm sm:text-base" },
  { char: "◇", cls: "right-[8%] top-[10%]", depth: 1.1, size: "text-sm sm:text-base" },
  { char: "□", cls: "left-[34%] bottom-[14%]", depth: 2.4, size: "text-sm sm:text-base" },
  { char: "◈", cls: "right-[24%] bottom-[12%]", depth: 1.7, size: "text-base sm:text-lg" },
  { char: "△", cls: "left-[52%] top-[24%]", depth: 3.4, size: "text-xs sm:text-sm" },
];

export function ParallaxPageBackground({
  className = "",
}: ParallaxPageBackgroundProps) {
  const [prefersReducedMotion, setPrefersReducedMotion] = React.useState(false);

  React.useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  return (
    <div
      aria-hidden="true"
      className={cn(
        "fixed inset-0 pointer-events-none z-0 overflow-hidden select-none bg-[#F5F3EE] dark:bg-[#0A0A0A] transition-colors duration-300",
        className,
      )}
    >
      <ParallaxFloating
        sensitivity={prefersReducedMotion ? 0 : 1.8}
        easingFactor={0.08}
      >
        {FLOATING_SYMBOLS.map(({ char, cls, depth, size }, idx) => (
          <FloatingElement
            className={cls}
            depth={depth}
            key={`${char}-${idx}`}
          >
            <span
              className={cn(
                size,
                "select-none text-neutral-900/[0.15] dark:text-neutral-100/[0.15]",
              )}
            >
              {char}
            </span>
          </FloatingElement>
        ))}
      </ParallaxFloating>
    </div>
  );
}

export default ParallaxPageBackground;
