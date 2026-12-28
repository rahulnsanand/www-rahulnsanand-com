import type { Metadata } from "next";
import { aboutContent } from "@/lib/about";
import { absoluteUrl, formatPageTitle, siteContent, siteUrl } from "@/lib/site";

export const socialImage = {
  url: "/og-default.png",
  width: 1200,
  height: 630,
  alt: siteContent.name,
};

type PageMetadataInput = {
  title?: string;
  description: string;
  path: string;
  type?: "website" | "profile";
};

export function buildPageMetadata({ title, description, path, type = "website" }: PageMetadataInput): Metadata {
  const canonical = absoluteUrl(path);
  const socialTitle = title ? formatPageTitle(title) : siteContent.defaultTitle;

  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical },
    openGraph: {
      title: socialTitle,
      description,
      url: canonical,
      type,
      siteName: siteContent.name,
      locale: "en_US",
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [socialImage.url],
    },
  };
}

export function toAbsoluteUrl(value: string): string {
  return /^https?:\/\//i.test(value) ? value : absoluteUrl(value);
}

export const personId = `${siteUrl}/#person`;

const profileIcons = new Set(["github", "youtube", "linkedin", "medium", "devto", "x", "mastodon", "stackoverflow"]);

export const personSchema = {
  "@type": "Person",
  "@id": personId,
  name: siteContent.name,
  url: absoluteUrl("/about"),
  image: toAbsoluteUrl(aboutContent.profile.avatarUrl),
  sameAs: aboutContent.profile.socialLinks.filter((link) => profileIcons.has(link.icon)).map((link) => link.href),
};
