import type { Metadata } from "next";
import { AboutBody } from "./about-body";
import { aboutContent } from "@/lib/about";
import { serializeJsonLd } from "@/lib/json-ld";
import { buildPageMetadata, personSchema } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: aboutContent.meta.title,
  description: aboutContent.meta.description,
  path: "/about",
  type: "profile",
});

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: absoluteUrl("/about"),
  mainEntity: personSchema,
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />
      <AboutBody />
    </>
  );
}
