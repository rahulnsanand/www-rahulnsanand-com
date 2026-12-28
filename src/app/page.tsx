import type { Metadata } from "next";
import { Homepage } from "@/components/home/homepage";
import { homeContent } from "@/lib/home";
import { serializeJsonLd } from "@/lib/json-ld";
import { buildPageMetadata, personId, personSchema } from "@/lib/seo";
import { absoluteUrl, siteContent, siteUrl } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  description: homeContent.meta.description,
  path: "/",
});

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: absoluteUrl("/"),
      name: siteContent.name,
      alternateName: siteContent.shortName,
      publisher: { "@id": personId },
    },
    personSchema,
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />
      <Homepage />
    </>
  );
}
