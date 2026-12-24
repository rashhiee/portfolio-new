// Built using Hyperiux Vault (Linear-to-Orbit Edition)
"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useMotionValueEvent,
  type MotionValue,
} from "framer-motion";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const SCALE: Partial<Record<number, number>> = {
  1: 0.88,
  2: 0.78,
  3: 0.88,
  4: 0.78,
  5: 0.78,
  6: 0.88,
  7: 0.88,
  8: 0.68,
};
const s = (i: number) => SCALE[i] ?? 1;

const CARD_LAYOUT: Omit<StackSpreadCard, "item">[] = [
  {
    linearOffset: { x: -35, y: 0 },
    linearRotate: -5,
    target: { x: -22, y: -36, rotate: -4, scale: s(8), w: 16, h: 21 },
    targetSm: { x: -22, y: -40 },
    z: 2,
  },
  {
    linearOffset: { x: -25, y: 0 },
    linearRotate: -3,
    target: { x: 34, y: -32, rotate: 6, scale: s(7), w: 17, h: 30 },
    targetSm: { x: 22, y: -40 },
    z: 3,
  },
  {
    linearOffset: { x: -15, y: 0 },
    linearRotate: -1,
    target: { x: -38, y: -4, rotate: -2, scale: s(6), w: 14, h: 30 },
    targetSm: { x: -22, y: -19 },
    z: 4,
  },
  {
    linearOffset: { x: -5, y: 0 },
    linearRotate: 1,
    target: { x: 4, y: -34, rotate: 3, scale: s(5), w: 24, h: 28 },
    targetSm: { x: 22, y: -19 },
    z: 5,
  },
  {
    linearOffset: { x: 5, y: 0 },
    linearRotate: 2,
    target: { x: 38, y: 8, rotate: -3, scale: s(4), w: 17, h: 30 },
    targetSm: { x: -22, y: 20 },
    z: 6,
  },
  {
    linearOffset: { x: 15, y: 0 },
    linearRotate: 3,
    target: { x: -26, y: 36, rotate: 5, scale: s(3), w: 21, h: 24 },
    targetSm: { x: 22, y: 20 },
    z: 7,
  },
  {
    linearOffset: { x: 25, y: 0 },
    linearRotate: 4,
    target: { x: 2, y: 38, rotate: -2, scale: s(2), w: 19, h: 25 },
    targetSm: { x: -22, y: 40 },
    z: 8,
  },
  {
    linearOffset: { x: 35, y: 0 },
    linearRotate: 5,
    target: { x: 32, y: 36, rotate: 4, scale: s(1), w: 15, h: 19 },
    targetSm: { x: 22, y: 40 },
    z: 9,
  },
];

const SCATTER_START = 0.12;
const SCATTER_END = 0.85;
const PARALLAX_INTENSITY = 2.8;
const SPRING_CONFIG = { stiffness: 80, damping: 22, mass: 0.7 };
const PROGRESS_SPRING = { stiffness: 100, damping: 30, restDelta: 0.0001 };

const RESPONSIVE = {
  desktop: {
    scale: null as number | null,
    small: false,
    colX: null as number | null,
    card: null as { w: number; h: number } | null,
  },
  small: {
    scale: 0.72,
    small: true,
    colX: 22,
    card: { w: 40, h: 20 },
  },
};

const SMALL_SCREEN_QUERY = "(max-width: 767px), (pointer: coarse)";

function subscribeToSmallScreen(callback: () => void) {
  const query = window.matchMedia(SMALL_SCREEN_QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function useResponsive() {
  const isSmall = useSyncExternalStore(
    subscribeToSmallScreen,
    () => window.matchMedia(SMALL_SCREEN_QUERY).matches,
    () => false,
  );
  return isSmall ? RESPONSIVE.small : RESPONSIVE.desktop;
}

function usePointerParallax(active: boolean, enabled: boolean) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING_CONFIG);
  const y = useSpring(rawY, SPRING_CONFIG);

  useEffect(() => {
    if (!enabled) return;
    if (!active) {
      rawX.set(0);
      rawY.set(0);
      return;
    }

    const onMove = (event: PointerEvent) => {
      rawX.set((event.clientX / window.innerWidth - 0.5) * 2);
      rawY.set((event.clientY / window.innerHeight - 0.5) * 2);
    };
    const onLeave = () => {
      rawX.set(0);
      rawY.set(0);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [active, enabled, rawX, rawY]);

  return { x, y };
}

export interface StackSpreadItem {
  src: string;
  title: string;
  href: string;
}

export interface StackSpreadTarget {
  x: number;
  y: number;
  rotate: number;
  scale?: number;
  w: number;
  h: number;
}

export interface StackSpreadCard {
  item: StackSpreadItem;
  target: StackSpreadTarget;
  targetSm?: { x: number; y: number };
  linearRotate?: number;
  linearOffset?: { x: number; y: number };
  z?: number;
}

function Card({
  card,
  progress,
  reduce,
  scaleMul,
  isSmall,
  colX,
  fixedCard,
  stackScale,
  cardRadius,
  pointer,
  index,
  total,
  isSpreadActive,
}: {
  card: StackSpreadCard;
  progress: MotionValue<number>;
  reduce: boolean | null;
  scaleMul: number | null;
  isSmall: boolean;
  colX: number | null;
  fixedCard: { w: number; h: number } | null;
  stackScale: number;
  cardRadius: number;
  pointer: { x: MotionValue<number>; y: MotionValue<number> };
  index: number;
  total: number;
  isSpreadActive: boolean;
}) {
  const { item, target } = card;

  const flat = reduce === true;
  const linearRotate = flat ? 0 : card.linearRotate ?? 0;
  const linearOffset = card.linearOffset ?? { x: 0, y: 0 };
  const restScale = scaleMul ?? target.scale ?? 1;

  const sm = isSmall && card.targetSm ? card.targetSm : null;
  const endX = sm ? (colX != null ? Math.sign(sm.x) * colX : sm.x) : target.x;
  const endY = sm ? sm.y : target.y;
  const endRotate = flat || isSmall ? 0 : target.rotate;

  const depthFactor = 0.5 + (index / (total - 1 || 1)) * 0.7;

  const translate = useTransform(
    [progress, pointer.x, pointer.y],
    ([p, px, py]: number[]) => {
      const easeP = p < 0.5 ? 2 * p * p : -1 + (4 - 2 * p) * p;
      const tx = linearOffset.x + (endX - linearOffset.x) * easeP;
      const ty = linearOffset.y + (endY - linearOffset.y) * easeP;

      const dx = tx - px * PARALLAX_INTENSITY * depthFactor * p;
      const dy = ty - py * PARALLAX_INTENSITY * depthFactor * p;
      return `calc(-50% + ${dx}vw) calc(-50% + ${dy / 100} * var(--stack-height))`;
    }
  );

  const rotate = useTransform(progress, [0, 1], [linearRotate, endRotate]);
  const scale = useTransform(progress, [0, 1], [stackScale, restScale]);

  return (
    <motion.div
      className="absolute left-1/2 top-1/2 cursor-pointer will-change-transform focus-within:z-[100]!"
      style={{
        width: `${fixedCard ? fixedCard.w : target.w}vw`,
        height: `calc(${(fixedCard?.h ?? target.h) / 100} * var(--stack-height))`,
        zIndex: card.z ?? 1,
        translate,
        rotate,
        scale,
      }}
      whileHover={
        isSpreadActive && !isSmall && !flat
          ? { scale: restScale * 1.06, y: -12, zIndex: 100, transition: { type: "spring", stiffness: 300, damping: 20 } }
          : undefined
      }
    >
      <Link
        href={item.href}
        aria-label={item.title}
        className="group relative block size-full overflow-hidden bg-neutral-900 shadow-2xl shadow-black/20 ring-1 ring-black/10 transition-shadow duration-300 hover:shadow-black/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500 dark:shadow-black/60 dark:ring-white/15"
        style={{ borderRadius: `${cardRadius}px` }}
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-black/25 via-transparent to-white/10 opacity-70 pointer-events-none z-10" />
        {item.src ? (
          <Image
            src={item.src}
            alt=""
            fill
            sizes="(max-width: 767px) 40vw, 24vw"
            draggable={false}
            className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
          />
        ) : (
          <div className="flex size-full items-center justify-center bg-linear-to-br from-slate-800 via-slate-950 to-emerald-950 p-2 text-center font-mono text-sm text-white">
            {item.title}
          </div>
        )}
        {item.src && (
          <span className={`absolute inset-x-0 bottom-0 z-10 bg-linear-to-t from-black/90 to-transparent px-2 pb-2 pt-5 text-xs font-medium leading-tight text-white transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 sm:px-3 sm:text-sm ${isSpreadActive && isSmall ? "opacity-100" : "opacity-0"}`}>
            {item.title}
          </span>
        )}
      </Link>
    </motion.div>
  );
}

interface StackSpreadStageProps {
  cards: StackSpreadCard[];
  scrollLength?: number;
  bgColor?: string;
  stackScale?: number;
  cardRadius?: number;
  textColor?: string;
  textFadeStart?: number;
  showScrollHint?: boolean;
  title: string;
  subtitle?: string;
}

function StackSpreadStage({
  cards,
  scrollLength = 380,
  bgColor,
  stackScale = 0.72,
  cardRadius = 12,
  textColor,
  textFadeStart = 0.28,
  showScrollHint = true,
  title,
  subtitle,
}: StackSpreadStageProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scale: scaleMul, small: isSmall, colX, card: fixedCard } = useResponsive();

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, PROGRESS_SPRING);

  const animatedProgress = useTransform(
    smoothProgress,
    [0, SCATTER_START, SCATTER_END, 1],
    [0, 0, 1, 1]
  );
  const staticProgress = useMotionValue(1);
  const progress = reduce ? staticProgress : animatedProgress;

  const [spread, setSpread] = useState(false);
  useMotionValueEvent(animatedProgress, "change", (p) => {
    setSpread((was) => (was ? p > 0.985 : p >= 0.999));
  });

  const parallaxEnabled = reduce !== true && !isSmall;
  const pointer = usePointerParallax(spread, parallaxEnabled);

  const noScale = reduce === true;
  const copyOpacity = useTransform(progress, [textFadeStart, textFadeStart + 0.3], [0, 1]);
  const copyScale = useTransform(progress, [textFadeStart, 0.88], [0.9, 1]);
  const hintOpacity = useTransform(progress, [0, SCATTER_START], [1, 0]);

  return (
    <section
      ref={wrapRef}
      id="all-works"
      aria-labelledby="stack-spread-heading"
      className="relative w-full select-none bg-neutral-100 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-50 transition-colors duration-300"
      style={{ height: reduce ? "100dvh" : `${scrollLength}dvh`, backgroundColor: bgColor }}
    >
      <div className="sticky top-0 h-dvh w-full overflow-hidden [--stack-height:calc(100dvh-3.5rem)]">
        {/* Soft background ambient glow */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-30 blur-[100px]">
          <div className="w-[50vw] h-[50vw] rounded-full bg-neutral-300 dark:bg-neutral-800 mix-blend-multiply dark:mix-blend-screen" />
        </div>

        {/* Centre Brand Headline */}
        <motion.div
          className="pointer-events-none absolute inset-x-0 top-0 bottom-14 z-5 flex flex-col items-center justify-center px-6 text-center max-md:px-8"
          style={{
            opacity: copyOpacity,
            scale: noScale ? 1 : copyScale,
          }}
        >
          <h1
            id="stack-spread-heading"
            className="w-full whitespace-pre-line text-[4.8vw] font-light tracking-tight max-md:text-[10vw]"
            style={textColor ? { color: textColor } : undefined}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              className="mt-[1.4vw] w-full max-w-[40ch] text-[1.1vw] font-light leading-relaxed tracking-wide max-md:mt-3 max-md:text-[3.6vw] opacity-60"
              style={textColor ? { color: textColor } : undefined}
            >
              {subtitle}
            </p>
          )}
        </motion.div>

        {/* Cards Layout Stage */}
        <div className="absolute inset-x-0 top-0 bottom-14 z-10">
          {cards.map((card, i) => (
            <Card
              key={card.item.href}
              card={card}
              progress={progress}
              reduce={reduce}
              scaleMul={scaleMul}
              isSmall={isSmall}
              colX={colX}
              fixedCard={fixedCard}
              stackScale={stackScale}
              cardRadius={cardRadius}
              pointer={pointer}
              index={i}
              total={cards.length}
              isSpreadActive={spread || reduce === true}
            />
          ))}
        </div>

        {/* Scroll Instruction Hint */}
        {showScrollHint && !reduce && (
          <motion.div
            className="pointer-events-none absolute inset-x-0 bottom-[calc(3.5rem+4dvh)] z-20 flex flex-col items-center gap-[0.8vh] text-[0.75vw] font-medium uppercase tracking-[0.25em] max-md:gap-1 max-md:text-[2.6vw]"
            style={{
              opacity: hintOpacity,
              ...(textColor ? { color: textColor } : {}),
            }}
          >
            <span className="opacity-75">Scroll to Expand</span>
            <div className="w-[1px] h-6 bg-current opacity-25 relative overflow-hidden">
              <motion.div
                className="absolute inset-x-0 top-0 bg-current h-full"
                animate={{ y: ["-100%", "100%"] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

export interface StackSpreadProps {
  items: readonly StackSpreadItem[];
  title: string;
  subtitle?: string;
  scrollLength?: number;
  bgColor?: string;
  stackScale?: number;
  cardRadius?: number;
  textColor?: string;
  textFadeStart?: number;
  showScrollHint?: boolean;
}

export default function StackSpread({
  items,
  title,
  subtitle,
  scrollLength = 380,
  bgColor,
  stackScale = 0.72,
  cardRadius = 12,
  textColor,
  textFadeStart = 0.28,
  showScrollHint = true,
}: StackSpreadProps) {
  const cards = CARD_LAYOUT.flatMap((layout, index) => {
    const item = items[index];
    return item ? [{ ...layout, item }] : [];
  });

  return (
    <>
      <div className="hidden md:block [@media(pointer:coarse)]:hidden">
        <StackSpreadStage
          cards={cards}
          title={title}
          subtitle={subtitle}
          scrollLength={scrollLength}
          bgColor={bgColor}
          stackScale={stackScale}
          cardRadius={cardRadius}
          textColor={textColor}
          textFadeStart={textFadeStart}
          showScrollHint={showScrollHint}
        />
      </div>

      <section
        aria-labelledby="mobile-works-heading"
        className="min-h-dvh bg-neutral-100 px-4 pt-10 pb-[calc(6rem+env(safe-area-inset-bottom))] text-neutral-900 md:hidden [@media(pointer:coarse)]:block dark:bg-neutral-950 dark:text-neutral-50"
        style={{ backgroundColor: bgColor }}
      >
        <div className="mx-auto max-w-5xl">
          <h1 id="mobile-works-heading" className="text-balance text-4xl font-light tracking-tight sm:text-5xl">
            {title}
          </h1>
          {subtitle && <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>}
          <ul className="mt-7 grid gap-3 min-[480px]:grid-cols-2 lg:grid-cols-3">
            {[...items].reverse().map((item) => (
              <li key={item.href} className="min-w-0">
                <Link
                  href={item.href}
                  className="flex min-h-24 items-stretch overflow-hidden rounded-xl border border-black/10 bg-white/80 active:bg-neutral-200 dark:border-white/15 dark:bg-neutral-900 dark:active:bg-neutral-800"
                >
                  {item.src && (
                    <div className="relative w-24 shrink-0 bg-neutral-900">
                      <Image src={item.src} alt="" fill sizes="96px" className="object-cover" />
                    </div>
                  )}
                  <span className="flex min-w-0 flex-1 items-center justify-between gap-2 p-3">
                    <span className="text-sm font-medium [overflow-wrap:anywhere]">{item.title}</span>
                    <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
