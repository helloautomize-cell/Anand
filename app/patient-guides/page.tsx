import type { Metadata } from "next";
import "@/styles/article.css";
import "@/styles/guides.css";
import { pageMeta } from "@/lib/meta";
import { JsonLd } from "@/components/json-ld";
import { entityNodes, breadcrumbSchema, pageNode, itemListSchema, jsonLd } from "@/lib/schema";
import { loadContent } from "@/lib/content";
import { loadGuides, latestGuideReview } from "@/lib/guides";
import { GuidesIndexPage } from "@/components/pages/guides-index";
import { AnswerFx } from "@/components/fx/answer";

export function generateMetadata(): Metadata {
  return pageMeta("/patient-guides/", "patient-guides.md");
}

export default function Page() {
  const c = loadContent("patient-guides.md");
  const items = loadGuides().map((g) => ({ name: g.h1, url: g.url }));
  const page = {
    ...pageNode({
      url: "/patient-guides/",
      title: c.title,
      description: c.description,
      type: "CollectionPage",
      medical: true,
      mainEntity: undefined,
    }),
    "@type": ["CollectionPage", "WebPage"],
    dateModified: latestGuideReview(),
  };
  return (
    <>
      <JsonLd
        json={jsonLd([
          ...entityNodes(),
          page,
          itemListSchema("/patient-guides/", items),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Patient guides", url: "/patient-guides/" },
          ]),
        ])}
      />
      <GuidesIndexPage />
      <AnswerFx />
    </>
  );
}
