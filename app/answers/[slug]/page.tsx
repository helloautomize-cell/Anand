import type { Metadata } from "next";
import "@/styles/article.css";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/meta";
import { abs } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { entityNodes, breadcrumbSchema, faqSchema, pageNode, jsonLd, DOCTOR_ID } from "@/lib/schema";
import { contentFileForUrl } from "@/lib/content";
import { loadAnswers, loadAnswer } from "@/lib/answers";
import { parseQa, plain, splitSections } from "@/lib/md";
import { AnswerPage } from "@/components/pages/answer";
import { AnswerFx } from "@/components/fx/answer";
import { TocSpy } from "@/components/toc-spy";

export const dynamicParams = false;

export function generateStaticParams() {
  return loadAnswers().map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const a = loadAnswer(slug);
    if (!a) return {};
    const m = pageMeta(a.url, contentFileForUrl(a.url));
    const meta: Metadata = {
      ...m,
      keywords: [a.primaryKeyword, ...a.keywords],
      authors: [{ name: "Dr. Anand Yadav", url: abs("/about/") }],
      openGraph: {
        type: "article",
        url: abs(a.url),
        siteName: "Anand Heart Center Bhopal: Heart, Lung and Vascular Clinic",
        title: a.title,
        description: a.description,
        locale: "en_IN",
        images: [{ url: abs("/img/og-card.png"), width: 1200, height: 630, alt: a.title }],
        publishedTime: a.published,
        modifiedTime: a.lastReviewed,
        authors: [abs("/about/")],
        section: a.category,
      },
    };
    return meta;
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = loadAnswer(slug);
  if (!a) notFound();
  const secs = splitSections(a.body);
  const faq = secs.find((s) => /^frequently asked questions$/i.test(s.title));
  const qa = faq ? parseQa(faq.body) : a.faqs;
  const refs = (secs.find((s) => /^references$/i.test(s.title))?.body ?? "")
    .split("\n")
    .filter((l) => /^\s*\d+[.)]\s+/.test(l))
    .map((l) => l.replace(/^\s*\d+[.)]\s+/, "").trim());
  const about = {
    "@type": a.about.type,
    name: a.about.name,
  };
  const aboutNodes: object[] = [about];
  if (a.about.condition) aboutNodes.push({ "@type": "MedicalCondition", name: a.about.condition });
  const page = {
    ...pageNode({
      url: a.url,
      title: a.title,
      headline: a.h1,
      description: a.description,
      type: "MedicalWebPage",
      medical: true,
      about: aboutNodes.length === 1 ? aboutNodes[0] : aboutNodes,
      keywords: [a.primaryKeyword, ...a.keywords],
      lastReviewed: a.lastReviewed,
    }),
    datePublished: a.published,
    dateModified: a.lastReviewed,
    mainEntity: { "@id": `${abs(a.url)}#faq` },
    "@type": ["MedicalWebPage", "WebPage"],
    significantLink: abs(a.pillar),
    relatedLink: a.related.map((r) => abs(`/answers/${r}/`)),
    citation: refs.map((r) => ({ "@type": "CreativeWork", name: plain(r) })),
    speakable: { "@type": "SpeakableSpecification", cssSelector: [".ar-qa p", ".ar-key"] },
    isAccessibleForFree: true,
    author: { "@id": DOCTOR_ID },
  };
  return (
    <>
      <JsonLd
        json={jsonLd([
          ...entityNodes(),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Patient answers", url: "/answers/" },
            { name: a.h1, url: a.url },
          ]),
          page,
          faqSchema(qa.map((f) => ({ q: plain(f.q), a: f.a })), a.url),
        ])}
      />
      <AnswerPage a={a} />
      <AnswerFx />
      <TocSpy />
    </>
  );
}
