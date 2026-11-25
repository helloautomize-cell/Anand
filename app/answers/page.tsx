import type { Metadata } from "next";
import "@/styles/article.css";
import { pageMeta } from "@/lib/meta";
import { JsonLd } from "@/components/json-ld";
import { entityNodes, breadcrumbSchema, pageNode, itemListSchema, jsonLd } from "@/lib/schema";
import { loadContent } from "@/lib/content";
import { loadAnswers } from "@/lib/answers";
import { AnswersIndexPage } from "@/components/pages/answers-index";
import { AnswerFx } from "@/components/fx/answer";

export function generateMetadata(): Metadata {
  return pageMeta("/answers/", "answers.md");
}

export default function Page() {
  const c = loadContent("answers.md");
  const items = loadAnswers().map((a) => ({ name: a.h1, url: a.url }));
  return (
    <>
      <JsonLd
        json={jsonLd([
          ...entityNodes(),
          pageNode({ url: "/answers/", title: c.title, description: c.description, type: "CollectionPage", medical: true, mainEntity: undefined }),
          itemListSchema("/answers/", items),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Patient answers", url: "/answers/" },
          ]),
        ])}
      />
      <AnswersIndexPage />
      <AnswerFx />
    </>
  );
}
