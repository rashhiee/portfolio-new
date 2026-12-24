"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { BLOG_POSTS, FREELANCE_GUIDE } from "@/data/blogs";

interface CollageCardItem {
  id: number;
  order: number;
  slug: string;
  title: string;
  category: string;
  readingTime: string;
  zIndex: number;
  src: string;
  alt: string;
  baseX: number;
  yOffset: number;
}

const COLLAGE_POSITIONS = [
  { baseX: -320, yOffset: 15 },
  { baseX: -160, yOffset: 32 },
  { baseX: 0, yOffset: 8 },
  { baseX: 160, yOffset: 22 },
  { baseX: 320, yOffset: 44 },
];

const COLLAGE_ITEMS: CollageCardItem[] = BLOG_POSTS
  .filter((post) => post.slug !== FREELANCE_GUIDE.slug)
  .slice(0, COLLAGE_POSITIONS.length)
  .map((post, index) => ({
    ...COLLAGE_POSITIONS[index],
    id: index + 1,
    order: index,
    slug: post.slug,
    title: post.title,
    category: post.category,
    readingTime: post.readingTime,
    zIndex: (COLLAGE_POSITIONS.length - index) * 10,
    src: post.coverImage,
    alt: post.altText,
  }));

export const PhotoGallery = ({
  animationDelay = 0.3,
}: {
  animationDelay?: number;
}) => {
  const [isVisible, setIsVisible] = React.useState(false);
  const [isLoaded, setIsLoaded] = React.useState(false);
  const [windowWidth, setWindowWidth] = React.useState(1200);

  React.useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    handleResize();
    window.addEventListener("resize", handleResize);

    const visibilityTimer = setTimeout(() => {
      setIsVisible(true);
    }, animationDelay * 1000);

    const animationTimer = setTimeout(() => {
      setIsLoaded(true);
    }, (animationDelay + 0.3) * 1000);

    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(visibilityTimer);
      clearTimeout(animationTimer);
    };
  }, [animationDelay]);

  // Compute responsive layout variables
  // Desktop (>= 1024px): 220px card, 100% spread (baseX)
  // Tablet (640px - 1023px): 185px card, 62% spread
  // Mobile (< 640px): 150px card, 36% spread (no overflow on 375px)
  const isMobile = windowWidth < 640;
  const isTablet = windowWidth >= 640 && windowWidth < 1024;

  const cardWidth = isMobile ? 150 : isTablet ? 185 : 220;
  const cardHeight = cardWidth;
  const spreadFactor = isMobile ? 0.36 : isTablet ? 0.65 : 1.0;

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const photoVariants = {
    hidden: () => ({
      x: 0,
      y: 0,
      scale: 0.95,
      opacity: 0,
    }),
    visible: (custom: { x: number; y: number; order: number }) => ({
      x: custom.x,
      y: custom.y,
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 75,
        damping: 14,
        mass: 1,
        delay: custom.order * 0.1,
      },
    }),
  };

  return (
    <section
      aria-label="Blog Articles Gallery"
      className="pt-10 sm:pt-16 md:pt-24 pb-10 md:pb-20 relative w-full overflow-hidden flex flex-col items-center"
    >
      {/* Subtle Background Grid Pattern */}
      <div className="absolute inset-0 max-md:hidden top-[160px] -z-10 h-[320px] w-full bg-transparent bg-[linear-gradient(to_right,#57534e_1px,transparent_1px),linear-gradient(to_bottom,#57534e_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-20 [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)] dark:bg-[linear-gradient(to_right,#a8a29e_1px,transparent_1px),linear-gradient(to_bottom,#a8a29e_1px,transparent_1px)]" />

      {/* Eyebrow */}
      <p className="my-2 text-center text-xs sm:text-sm font-light uppercase tracking-widest text-slate-500 dark:text-slate-400">
        INSIGHTS · ENGINEERING · EXPERIENCE
      </p>

      {/* Main Heading */}
      <h1 className="z-20 mx-auto max-w-2xl px-4 py-2 text-center text-4xl sm:text-6xl md:text-7xl font-normal tracking-tight text-slate-900 dark:text-slate-100 leading-[1.15]">
        Welcome to My <br />
        <span className="text-rose-500 inline-block mt-1">Blogs</span>
      </h1>

      <article className="mx-auto mt-7 w-full max-w-4xl px-4 sm:px-6">
        <Link
          href={`/blogs/${FREELANCE_GUIDE.slug}`}
          className="group grid overflow-hidden rounded-2xl border border-slate-200 bg-white/90 shadow-sm transition-colors hover:border-rose-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500 sm:grid-cols-2 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="relative aspect-[16/9] overflow-hidden sm:aspect-auto sm:min-h-56">
            <Image
              src={FREELANCE_GUIDE.coverImage}
              alt=""
              fill
              loading="eager"
              sizes="(min-width: 896px) 424px, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center gap-3 p-4 sm:p-6">
            <span className="text-xs font-semibold tracking-wide text-rose-700 dark:text-rose-300">
              Freelance guide · {FREELANCE_GUIDE.readingTime}
            </span>
            <h2 className="text-balance text-2xl font-semibold tracking-tight text-slate-950 dark:text-slate-100">
              {FREELANCE_GUIDE.title}
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{FREELANCE_GUIDE.subtitle}</p>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium group-hover:underline">
              Read the guide
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </span>
          </div>
        </Link>
      </article>

      {/* Overlapping Collage Canvas */}
      <div
        className="relative my-4 hidden w-full items-center justify-center md:flex [@media(pointer:coarse)]:hidden"
        style={{ height: `${cardHeight + 110}px` }}
      >
        <motion.div
          className="relative mx-auto flex w-full max-w-6xl justify-center items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: isVisible ? 1 : 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          <motion.div
            className="relative flex w-full justify-center items-center"
            variants={containerVariants}
            initial="hidden"
            animate={isLoaded ? "visible" : "hidden"}
          >
            <div
              className="relative flex items-center justify-center"
              style={{ width: `${cardWidth}px`, height: `${cardHeight}px` }}
            >
              {/* Render in reverse order so higher zIndex cards render correctly in DOM */}
              {[...COLLAGE_ITEMS].reverse().map((item) => {
                const computedX = Math.round(item.baseX * spreadFactor);
                const computedY = Math.round(item.yOffset * (isMobile ? 0.6 : 1));

                return (
                  <motion.div
                    key={item.id}
                    className="absolute left-0 top-0"
                    style={{ zIndex: item.zIndex }}
                    variants={photoVariants}
                    custom={{
                      x: computedX,
                      y: computedY,
                      order: item.order,
                    }}
                  >
                    <CollageCard
                      item={item}
                      width={cardWidth}
                      height={cardHeight}
                    />
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      </div>

      <ul className="mx-auto mt-6 grid w-full max-w-4xl gap-3 px-4 min-[520px]:grid-cols-2 md:hidden [@media(pointer:coarse)]:grid">
        {COLLAGE_ITEMS.map((item) => (
          <li key={item.slug} className="min-w-0">
            <Link
              href={`/blogs/${item.slug}`}
              className="flex min-h-24 items-stretch overflow-hidden rounded-xl border border-slate-200 bg-white/90 active:bg-slate-100 dark:border-slate-800 dark:bg-slate-900/80 dark:active:bg-slate-800"
            >
              <span className="relative w-20 shrink-0 overflow-hidden bg-slate-200 sm:w-24 dark:bg-slate-800">
                <Image src={item.src} alt="" fill sizes="(min-width: 640px) 96px, 80px" className="object-cover" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col justify-center gap-1 p-3">
                <span className="text-sm font-medium leading-snug text-slate-900 dark:text-slate-100">{item.title}</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">{item.readingTime}</span>
              </span>
              <ArrowUpRight aria-hidden="true" className="mr-3 size-4 shrink-0 self-center text-slate-500" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

export const CollageCard = ({
  item,
  width,
  height,
}: {
  item: CollageCardItem;
  width: number;
  height: number;
}) => {
  const rotation = (item.id % 2 === 0 ? 1 : -1) * (1.5 + (item.id % 3));
  const [isHovered, setIsHovered] = React.useState(false);
  const x = useMotionValue(width / 2);
  const y = useMotionValue(height / 2);

  function handleMouseMove(e: React.MouseEvent<HTMLAnchorElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
  }

  return (
    <Link
      href={`/blogs/${item.slug}`}
      aria-label={`Read article: ${item.title}`}
      title={item.title}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
      className="group block relative select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2 rounded-3xl"
      style={{
        width,
        height,
      }}
    >
      <motion.div
        whileHover={{
          scale: 1.08,
          y: -10,
          rotateZ: 0,
          zIndex: 999,
          transition: { type: "spring", stiffness: 260, damping: 20 },
        }}
        whileTap={{ scale: 0.98 }}
        animate={{ rotate: isHovered ? 0 : rotation }}
        transition={{ duration: 0.2 }}
        className="relative h-full w-full rounded-3xl overflow-hidden shadow-md group-hover:shadow-2xl group-hover:shadow-rose-500/20 transition-shadow duration-300 border border-slate-200/80 dark:border-slate-800 bg-slate-900"
      >
        {/* Collage Image */}
        <Image
          fill
          src={item.src}
          alt={item.alt}
          sizes={`${width}px`}
          priority={item.id <= 2}
          className="object-cover rounded-3xl group-hover:scale-105 transition-transform duration-500"
        />

        {/* Subtle Dark Gradient Overlay for Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-40 group-hover:opacity-75 transition-opacity duration-300 rounded-3xl" />

        {/* Hover / Active Badge showing Article Title */}
        <div
          className={cn(
            "absolute inset-x-2 bottom-2 p-2.5 rounded-2xl bg-slate-950/85 backdrop-blur-md border border-white/10 text-white transition-all duration-300 pointer-events-none",
            isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"
          )}
        >
          <div className="flex items-center justify-between gap-1 mb-1">
            <span className="text-[9px] uppercase tracking-wider font-semibold text-rose-400 truncate">
              {item.category}
            </span>
            <span className="text-[9px] text-slate-300 shrink-0">
              {item.readingTime}
            </span>
          </div>
          <p className="text-[11px] font-bold text-slate-100 leading-snug line-clamp-2">
            {item.title}
          </p>
          <div className="mt-1 flex items-center gap-1 text-[10px] font-medium text-rose-300">
            <span>Read Article</span>
            <ArrowUpRight className="size-2.5" />
          </div>
        </div>

        {/* Always-Visible Subtle Corner Icon */}
        <div className="absolute top-2.5 right-2.5 size-7 rounded-full bg-slate-900/60 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white/90 group-hover:bg-rose-500 group-hover:text-white transition-colors">
          <ArrowUpRight className="size-3.5" />
        </div>
      </motion.div>
    </Link>
  );
};

export default PhotoGallery;
