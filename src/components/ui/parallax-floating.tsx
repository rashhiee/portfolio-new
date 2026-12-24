"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
} from "react";
import { cn } from "@/lib/utils";

interface FloatingContextType {
  registerElement: (id: string, element: HTMLDivElement, depth: number) => void;
  unregisterElement: (id: string) => void;
}

const FloatingContext = createContext<FloatingContextType | null>(null);

export interface ParallaxFloatingProps {
  children: ReactNode;
  className?: string;
  sensitivity?: number;
  easingFactor?: number;
}

export function ParallaxFloating({
  children,
  className,
  sensitivity = 1,
  easingFactor = 0.05,
}: ParallaxFloatingProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const elementsMap = useRef(
    new Map<
      string,
      {
        element: HTMLDivElement;
        depth: number;
        currentPosition: { x: number; y: number };
      }
    >(),
  );

  const registerElement = useCallback(
    (id: string, element: HTMLDivElement, depth: number) => {
      elementsMap.current.set(id, {
        currentPosition: { x: 0, y: 0 },
        depth,
        element,
      });
    },
    [],
  );

  const unregisterElement = useCallback((id: string) => {
    elementsMap.current.delete(id);
  }, []);

  const contextValue = useMemo(
    () => ({ registerElement, unregisterElement }),
    [registerElement, unregisterElement],
  );

  useEffect(() => {
    const container = containerRef.current;
    const elements = elementsMap.current;
    if (!container) return;

    if (sensitivity === 0) {
      for (const data of elements.values()) {
        data.currentPosition = { x: 0, y: 0 };
        data.element.style.removeProperty("transform");
      }
      return;
    }

    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    function moveToward(current: number, target: number) {
      return Math.abs(target - current) < 0.25
        ? target
        : current + (target - current) * easingFactor;
    }

    function draw() {
      let needsFrame = false;
      for (const data of elements.values()) {
        const strength = (data.depth * sensitivity) / 20;
        const targetX = pointerX * strength;
        const targetY = pointerY * strength;
        const x = moveToward(data.currentPosition.x, targetX);
        const y = moveToward(data.currentPosition.y, targetY);

        if (x !== data.currentPosition.x || y !== data.currentPosition.y) {
          data.currentPosition = { x, y };
          data.element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        }
        if (x !== targetX || y !== targetY) needsFrame = true;
      }
      frame = needsFrame ? requestAnimationFrame(draw) : 0;
    }

    const move = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = event.clientX - (rect.left + rect.width / 2);
      pointerY = event.clientY - (rect.top + rect.height / 2);
      if (!frame) frame = requestAnimationFrame(draw);
    };

    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, [easingFactor, sensitivity]);

  return (
    <FloatingContext.Provider value={contextValue}>
      <div
        className={cn("absolute top-0 left-0 h-full w-full", className)}
        ref={containerRef}
      >
        {children}
      </div>
    </FloatingContext.Provider>
  );
}

export interface FloatingElementProps {
  children: ReactNode;
  className?: string;
  depth?: number;
}

export function FloatingElement({
  children,
  className,
  depth = 1,
}: FloatingElementProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const context = useContext(FloatingContext);

  useEffect(() => {
    if (!elementRef.current || !context) return;
    context.registerElement(id, elementRef.current, depth ?? 0.01);
    return () => context.unregisterElement(id);
  }, [id, depth, context]);

  return (
    <div
      className={cn("absolute will-change-transform", className)}
      ref={elementRef}
    >
      {children}
    </div>
  );
}

export default ParallaxFloating;
