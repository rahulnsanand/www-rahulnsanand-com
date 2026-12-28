import type { Metadata } from "next";
import { BlogDashboard } from "@/components/blog/blog-dashboard";
import { getAllBlogPostSummaries } from "@/lib/blog";
import { blogsPageContent } from "@/lib/blogs-page";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: blogsPageContent.meta.title,
  description: blogsPageContent.meta.description,
  path: "/blogs",
});

export default async function BlogsPage() {
  const posts = await getAllBlogPostSummaries();
  return <BlogDashboard posts={posts} />;
}
