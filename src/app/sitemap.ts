import type { MetadataRoute } from "next";
import { getAllBlogSlugs } from "@/data/blogs";
import { getAllProjectSlugs } from "@/data/projects";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/experience",
    "/projects",
    "/blogs",
    ...getAllProjectSlugs().map((slug) => `/projects/${slug}`),
    ...getAllBlogSlugs().map((slug) => `/blogs/${slug}`),
  ].map((path) => ({ url: new URL(path, SITE_URL).href }));
}
