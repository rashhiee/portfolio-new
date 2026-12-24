"use client";

import * as React from "react";

const INTERACTIVE_SELECTOR =
  'a, button, img, input, textarea, select, [role="button"], [role="option"]';

function subscribePointerFine(callback: () => void) {
  const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getPointerFineSnapshot() {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

function getPointerFineServerSnapshot() {
  return false;
}

export function CursorFollower() {
  const isPointerFine = React.useSyncExternalStore(
    subscribePointerFine,
    getPointerFineSnapshot,
    getPointerFineServerSnapshot,
  );

  const dotRef = React.useRef<HTMLDivElement>(null);
  const borderRef = React.useRef<HTMLDivElement>(null);
  const mousePosition = React.useRef({ x: 0, y: 0 });
  const dotPosition = React.useRef({ x: 0, y: 0 });
  const borderDotPosition = React.useRef({ x: 0, y: 0 });
  const hasMovedRef = React.useRef(false);

  const [isVisible, setIsVisible] = React.useState(false);
  const [isHovering, setIsHovering] = React.useState(false);

  React.useEffect(() => {
    if (!isPointerFine) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const dotSmoothness = prefersReducedMotion ? 1 : 0.2;
    const borderSmoothness = prefersReducedMotion ? 1 : 0.1;
    let animationId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mousePosition.current = { x: e.clientX, y: e.clientY };

      if (!hasMovedRef.current) {
        hasMovedRef.current = true;
        dotPosition.current = { x: e.clientX, y: e.clientY };
        borderDotPosition.current = { x: e.clientX, y: e.clientY };
        if (dotRef.current) {
          dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
        }
        if (borderRef.current) {
          borderRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
        }
      }

      setIsVisible((prev) => (prev ? prev : true));

      const target = e.target as HTMLElement | null;
      const hoveringInteractive = Boolean(target?.closest(INTERACTIVE_SELECTOR));
      setIsHovering((prev) =>
        prev === hoveringInteractive ? prev : hoveringInteractive,
      );
      if (!animationId) animationId = requestAnimationFrame(animate);
    };

    const handleMouseLeave = () => {
      cancelAnimationFrame(animationId);
      animationId = 0;
      hasMovedRef.current = false;
      setIsVisible(false);
      setIsHovering(false);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    const lerp = (start: number, end: number, factor: number) =>
      Math.abs(end - start) < 0.25 ? end : start + (end - start) * factor;

    const animate = () => {
      dotPosition.current.x = lerp(
        dotPosition.current.x,
        mousePosition.current.x,
        dotSmoothness,
      );
      dotPosition.current.y = lerp(
        dotPosition.current.y,
        mousePosition.current.y,
        dotSmoothness,
      );

      borderDotPosition.current.x = lerp(
        borderDotPosition.current.x,
        mousePosition.current.x,
        borderSmoothness,
      );
      borderDotPosition.current.y = lerp(
        borderDotPosition.current.y,
        mousePosition.current.y,
        borderSmoothness,
      );

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotPosition.current.x}px, ${dotPosition.current.y}px, 0) translate(-50%, -50%)`;
      }
      if (borderRef.current) {
        borderRef.current.style.transform = `translate3d(${borderDotPosition.current.x}px, ${borderDotPosition.current.y}px, 0) translate(-50%, -50%)`;
      }

      const mouse = mousePosition.current;
      const dot = dotPosition.current;
      const border = borderDotPosition.current;
      const isSettled =
        dot.x === mouse.x && dot.y === mouse.y &&
        border.x === mouse.x && border.y === mouse.y;
      animationId = isSettled ? 0 : requestAnimationFrame(animate);
    };

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationId);
    };
  }, [isPointerFine]);

  if (!isPointerFine) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[100000] transition-opacity duration-200 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        ref={dotRef}
        className="absolute top-0 left-0 rounded-full bg-black dark:bg-white shadow-[0_0_1px_rgba(255,255,255,0.45)] dark:shadow-[0_0_1px_rgba(0,0,0,0.55)] will-change-transform"
        style={{
          width: "8px",
          height: "8px",
        }}
      />

      <div
        ref={borderRef}
        className="absolute top-0 left-0 rounded-full border border-black dark:border-white shadow-[0_0_1px_rgba(255,255,255,0.45)] dark:shadow-[0_0_1px_rgba(0,0,0,0.55)] will-change-transform"
        style={{
          width: isHovering ? "44px" : "28px",
          height: isHovering ? "44px" : "28px",
          transition: "width 0.3s ease-out, height 0.3s ease-out",
        }}
      />
    </div>
  );
}

export const Component = CursorFollower;
export default CursorFollower;
