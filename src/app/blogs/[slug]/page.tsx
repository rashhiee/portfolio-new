import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getBlogBySlug, getAllBlogSlugs, getRelatedBlogs } from "@/data/blogs";
import { BlogBreadcrumbs } from "@/components/blogs/BlogBreadcrumbs";
import { BlogArticleHero } from "@/components/blogs/BlogArticleHero";
import { BlogArticleContent } from "@/components/blogs/BlogArticleContent";
import { BlogArticleFooter } from "@/components/blogs/BlogArticleFooter";
import { ParallaxPageBackground } from "@/components/ui/ParallaxPageBackground";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_NAME, SITE_URL } from "@/lib/site";

interface BlogPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllBlogSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found | Muhammed Rashid",
      description: "The requested blog article could not be found.",
    };
  }

  const canonical = `/blogs/${post.slug}`;

  return {
    title: `${post.title} | ${SITE_NAME}`,
    description: post.excerpt,
    alternates: { canonical },
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      url: canonical,
      title: post.title,
      description: post.excerpt,
      authors: [SITE_URL],
      publishedTime: post.publishedAt?.length === 10 ? post.publishedAt : undefined,
      images: [
        {
          url: post.coverImage,
          alt: post.altText,
        },
      ],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function BlogPostPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  const related = getRelatedBlogs(post.slug, 3);
  const canonical = `${SITE_URL}/blogs/${post.slug}`;

  return (
    <div className="w-full min-h-screen pt-4 pb-28 font-sans selection:bg-rose-500 selection:text-white relative [--bg-primary:#F5F3EE] dark:[--bg-primary:#0A0A0A]">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          url: canonical,
          mainEntityOfPage: canonical,
          image: [new URL(post.coverImage, SITE_URL).href],
          author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: SITE_NAME, url: `${SITE_URL}/` },
          datePublished: post.publishedAt?.length === 10 ? post.publishedAt : undefined,
        }}
      />
      {/* Off-white & Black Parallax Floating Background (Light & Dark Modes) */}
      <ParallaxPageBackground />

      <div className="relative z-10 w-full">
        {/* Top Breadcrumbs */}
        <BlogBreadcrumbs articleTitle={post.title} />

        {/* Hero Section */}
        <BlogArticleHero post={post} />

        {/* Main Content Body */}
        <BlogArticleContent post={post} />

        {/* Footer Navigation & Related Articles */}
        <BlogArticleFooter relatedPosts={related} />
      </div>
    </div>
  );
}
