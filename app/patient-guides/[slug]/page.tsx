import type { Metadata } from "next";
import "@/styles/article.css";
import "@/styles/guides.css";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/meta";
import { abs } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { entityNodes, breadcrumbSchema, faqSchema, pageNode, jsonLd, DOCTOR_ID } from "@/lib/schema";
import { contentFileForUrl } from "@/lib/content";
import { loadGuides, loadGuide } from "@/lib/guides";
import { parseQa, plain, splitSections } from "@/lib/md";
import { GuidePage } from "@/components/pages/guide-article";
import { AnswerFx } from "@/components/fx/answer";
import { TocSpy } from "@/components/toc-spy";

export const dynamicParams = false;

export function generateStaticParams() {
  return loadGuides().map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const g = loadGuide(slug);
    if (!g) return {};
    const m = pageMeta(g.url, contentFileForUrl(g.url));
    const meta: Metadata = {
      ...m,
      keywords: [g.primaryKeyword, ...g.keywords],
      authors: [{ name: "Dr. Anand Yadav", url: abs("/about/") }],
      openGraph: {
        type: "article",
        url: abs(g.url),
        siteName: "Anand Heart Center Bhopal: Heart, Lung and Vascular Clinic",
        title: g.title,
        description: g.description,
        locale: "en_IN",
        images: [{ url: abs("/img/og-card.png"), width: 1200, height: 630, alt: g.title }],
        publishedTime: g.published,
        modifiedTime: g.lastReviewed,
        authors: [abs("/about/")],
        section: g.category,
      },
    };
    return meta;
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = loadGuide(slug);
  if (!g) notFound();
  const secs = splitSections(g.body);
  const faq = secs.find((s) => /^frequently asked questions$/i.test(s.title));
  const qa = faq ? parseQa(faq.body) : [];
  const aboutNodes: object[] = [{ "@type": g.about.type, name: g.about.name }];
  if (g.about.condition) aboutNodes.push({ "@type": "MedicalCondition", name: g.about.condition });
  const page = {
    ...pageNode({
      url: g.url,
      title: g.title,
      headline: g.h1,
      description: g.description,
      type: "MedicalWebPage",
      medical: true,
      about: aboutNodes.length === 1 ? aboutNodes[0] : aboutNodes,
      keywords: [g.primaryKeyword, ...g.keywords],
      lastReviewed: g.lastReviewed,
    }),
    datePublished: g.published,
    dateModified: g.lastReviewed,
    mainEntity: { "@id": `${abs(g.url)}#faq` },
    "@type": ["MedicalWebPage", "WebPage"],
    significantLink: abs(`/patient-guides/${g.pillar}/`),
    relatedLink: g.related.map((r) => abs(`/patient-guides/${r}/`)),
    speakable: { "@type": "SpeakableSpecification", cssSelector: [".ar-qa p", ".gd-key"] },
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
            { name: "Patient guides", url: "/patient-guides/" },
            { name: g.h1, url: g.url },
          ]),
          page,
          faqSchema(qa.map((f) => ({ q: plain(f.q), a: f.a })), g.url),
        ])}
      />
      <GuidePage g={g} />
      <AnswerFx />
      <TocSpy />
    </>
  );
}
