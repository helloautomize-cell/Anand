import type { Metadata } from "next";
import "@/styles/legal.css";
import { pageMeta } from "@/lib/meta";
import { JsonLd } from "@/components/json-ld";
import {
  entityNodes,
  breadcrumbSchema,
  faqSchema,
  pageNode,
  jsonLd,
} from "@/lib/schema";
import { loadContent } from "@/lib/content";
import { PrivacyPage } from "@/components/pages/privacy";
import { LegalFx } from "@/components/fx/privacy";

export function generateMetadata(): Metadata {
  return pageMeta("/privacy-policy/", "privacy-policy.md");
}

export default function Page() {
  const c = loadContent("privacy-policy.md");
  return (
    <>
      <JsonLd
        json={jsonLd([
          ...entityNodes(),
          pageNode({ url: "/privacy-policy/", title: c.title, description: c.description }),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Privacy policy", url: "/privacy-policy/" },
          ]),
          faqSchema(c.faqs, "/privacy-policy/"),
        ])}
      />
      <PrivacyPage />
      <LegalFx />
    </>
  );
}
