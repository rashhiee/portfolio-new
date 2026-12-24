"use client";

import { useSearchParams } from "next/navigation";
import { WorksWheel, type WorksWheelItem } from "@/components/ui/works-wheel";
import { BLOG_POSTS, getBlogBySlug } from "@/data/blogs";
import { BlogArticleModal } from "@/components/blogs/BlogArticleModal";

const wheelItems: WorksWheelItem[] = BLOG_POSTS.map((post) => ({
      id: post.id,
      title: post.title,
      image: post.image,
      category: post.category,
      date: post.date,
      readTime: post.readTime,
      description: post.subtitle,
      href: `#${post.id}`,
}));

export function BlogsClient() {
  const searchParams = useSearchParams();
  const selectedPost = getBlogBySlug(searchParams.get("article") ?? "") ?? null;

  const handleSelectPost = (item: WorksWheelItem) => {
    const matched = BLOG_POSTS.find(
      (p) => p.id === item.id || p.title === item.title
    );
    if (matched) {
      window.history.replaceState(null, "", `/blogs?article=${matched.id}`);
    }
  };

  const handleCloseModal = () => {
    window.history.replaceState(null, "", "/blogs");
  };

  return (
    <div className="relative w-full h-[calc(100dvh-3.5rem)] sm:h-screen flex flex-col justify-center overflow-hidden bg-[var(--bg-primary)] select-none">
      {/* 3D Wheel Stage */}
      <div className="relative flex-1 w-full min-h-0">
        <WorksWheel
          items={wheelItems}
          onItemSelect={handleSelectPost}
          className="h-full w-full bg-transparent"
        />
      </div>

      {/* Bottom clearance for floating dock */}
      <div className="h-14 sm:h-16 shrink-0 pointer-events-none" />

      {/* Article Reader Modal */}
      <BlogArticleModal post={selectedPost} onClose={handleCloseModal} />
    </div>
  );
}
