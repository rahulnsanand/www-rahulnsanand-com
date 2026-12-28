import "./blog-post-page.module.css"
import type { Metadata } from "next"
import Link from "next/link"
import { FadeInIframe } from "@/components/ui/fade-in-iframe"
import { FadeInImage } from "@/components/ui/fade-in-image"
import { ArrowLeft, DevToLogo, MediumLogo } from "@phosphor-icons/react/dist/ssr"
import { notFound } from "next/navigation"
import { FooterAccentText } from "@/components/layout/site-footer-accent"
import { BlogMarkdown } from "@/components/blog/blog-markdown"
import { BlogShareButton } from "@/components/blog/blog-share-button"
import { BlogScrollTopButton } from "@/components/blog/blog-scroll-top-button"
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/blog"
import { formatBlogDate, getBlogMediaImage, parseYouTubeVideoId } from "@/lib/blog-shared"
import { serializeJsonLd } from "@/lib/json-ld"
import { blogsPageContent } from "@/lib/blogs-page"
import { personId, socialImage, toAbsoluteUrl } from "@/lib/seo"
import { absoluteUrl, formatPageTitle, siteContent } from "@/lib/site"

const MAX_TITLE_LENGTH = 65

type BlogPostPageProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const posts = await getAllBlogPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getBlogPostBySlug(slug)

  if (!post) {
    return {
      title: blogsPageContent.post.notFoundTitle,
    }
  }

  const url = absoluteUrl(`/blogs/${post.slug}`)
  const mediaImage = getBlogMediaImage(post)
  const imageUrl = mediaImage ? toAbsoluteUrl(mediaImage) : toAbsoluteUrl(socialImage.url)
  const fitsWithSiteName = formatPageTitle(post.title).length <= MAX_TITLE_LENGTH
  const socialTitle = fitsWithSiteName ? formatPageTitle(post.title) : post.title

  return {
    title: fitsWithSiteName ? post.title : { absolute: post.title },
    description: post.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: socialTitle,
      description: post.description,
      url,
      type: "article",
      siteName: siteContent.name,
      locale: "en_US",
      publishedTime: `${post.date}T00:00:00.000Z`,
      modifiedTime: post.updatedAt,
      authors: [absoluteUrl("/about")],
      tags: post.tags,
      images: [{ url: imageUrl }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: post.description,
      images: [imageUrl],
    },
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = await getBlogPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const mediaImage = getBlogMediaImage(post)
  const youtubeVideoId = post.youtubeUrl ? parseYouTubeVideoId(post.youtubeUrl) : null
  const youtubePoster = youtubeVideoId
    ? `https://i.ytimg.com/vi/${youtubeVideoId}/hqdefault.jpg`
    : null
  const postUrl = absoluteUrl(`/blogs/${post.slug}`)
  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: `${post.date}T00:00:00.000Z`,
    dateModified: post.updatedAt,
    author: {
      "@type": "Person",
      "@id": personId,
      name: siteContent.name,
      url: absoluteUrl("/about"),
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl,
    },
    keywords: post.tags.join(", "),
    wordCount: post.wordCount,
    image: mediaImage ? toAbsoluteUrl(mediaImage) : undefined,
  }
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { name: siteContent.name, item: absoluteUrl("/") },
      { name: blogsPageContent.meta.title, item: absoluteUrl("/blogs") },
      { name: post.title, item: postUrl },
    ].map((crumb, index) => ({ "@type": "ListItem", position: index + 1, ...crumb })),
  }

  return (
    <article className="blog-post-page" aria-labelledby="blog-post-title">
      <FooterAccentText text={blogsPageContent.post.footerAccent} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(blogPostingSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />

      <Link
        href="/blogs"
        className="blog-post-back-link u-theme-fade-target u-focus-ring-target"
      >
        <ArrowLeft size={14} weight="duotone" aria-hidden="true" />
        <span>{blogsPageContent.post.backLabel}</span>
      </Link>

      <div className="blog-post-layout">
        <div className="blog-post-surface u-frosted-surface">
          {mediaImage || youtubeVideoId ? (
            <section
              className="blog-post-video"
              aria-label={post.youtubeUrl ? "Companion video" : "Cover image"}
            >
              <div className="blog-post-video-thumb">
                {youtubeVideoId ? (
                  <FadeInIframe
                    src={`https://www.youtube.com/embed/${youtubeVideoId}?rel=0`}
                    title={`Companion video for ${post.title}`}
                    frameClassName="blog-post-video-embed-frame"
                    iframeClassName="blog-post-video-embed"
                    placeholderClassName="blog-post-video-placeholder"
                    posterSrc={youtubePoster ?? undefined}
                    posterSizes="(max-width: 768px) 100vw, 780px"
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                ) : mediaImage ? (
                  <FadeInImage
                    src={mediaImage}
                    alt="Cover image for blog post"
                    fill
                    sizes="(max-width: 768px) 100vw, 780px"
                    frameClassName="blog-post-video-image-frame"
                    imageClassName="blog-post-video-image"
                    placeholderClassName="blog-post-video-placeholder"
                    priority
                  />
                ) : null}
              </div>
            </section>
          ) : null}

          <header className="blog-post-header">
            <h1 id="blog-post-title" className="blog-post-title">
              {post.title}
            </h1>
            <p className="blog-post-description">{post.description}</p>
            <div className="blog-post-meta-row">
              <div className="blog-post-meta">
                <span>{formatBlogDate(post.date)}</span>
                <span aria-hidden="true">-</span>
                <span>{`${post.readingTimeMinutes} min read`}</span>
                <span aria-hidden="true">-</span>
                <span className="blog-post-meta-author">
                  <Link
                    href="/about"
                    className="blog-post-meta-author-name u-theme-fade-target u-focus-ring-target"
                  >
                    {blogsPageContent.authorName}
                  </Link>
                </span>
              </div>
              <div
                className="blog-post-header-actions"
                role="group"
                aria-label="Post sharing actions"
              >
                <BlogShareButton title={post.title} url={postUrl} />
                {post.mediumUrl ? (
                  <a
                    href={post.mediumUrl}
                    className="blog-post-action-icon-link u-theme-fade-target u-focus-ring-target"
                    aria-label="Read this post on Medium"
                    title="Read on Medium"
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <MediumLogo size={16} weight="duotone" aria-hidden="true" />
                  </a>
                ) : null}
                {post.devtoUrl ? (
                  <a
                    href={post.devtoUrl}
                    className="blog-post-action-icon-link u-theme-fade-target u-focus-ring-target"
                    aria-label="Read this post on Dev.to"
                    title="Read on Dev.to"
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <DevToLogo size={16} weight="duotone" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>
          </header>

          <BlogMarkdown markdown={post.content} />

          <footer className="blog-post-footer">
            <ul className="blog-post-tags" aria-label="Post tags">
              {post.tags.map((tag) => (
                <li key={tag} className="blog-post-tag">
                  {tag}
                </li>
              ))}
            </ul>
          </footer>
        </div>
        <aside className="blog-post-side-actions" aria-label="Post page controls">
          <BlogScrollTopButton />
        </aside>
      </div>
    </article>
  )
}
