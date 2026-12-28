import type { Metadata } from "next";
import { ContactPageBody } from "@/components/contact/contact-page";
import { aboutContent } from "@/lib/about";
import { contactContent } from "@/lib/contact-content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: contactContent.meta.title,
  description: contactContent.meta.description,
  path: "/contact",
});

export default function ContactPage() {
  return <ContactPageBody socialLinks={aboutContent.profile.socialLinks} />;
}
