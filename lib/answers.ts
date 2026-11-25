import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

const faq = z.object({ q: z.string(), a: z.string() });

const answerSchema = z.object({
  title: z.string(),
  url: z.string(),
  description: z.string(),
  h1: z.string(),
  order: z.number(),
  primaryKeyword: z.string(),
  keywords: z.array(z.string()).default([]),
  category: z.string(),
  nodeLevel: z.string().default("L3"),
  pillar: z.string(),
  related: z.array(z.string()).default([]),
  about: z.object({ type: z.string(), name: z.string(), condition: z.string().optional() }),
  published: z.string(),
  lastReviewed: z.string(),
  faqs: z.array(faq).default([]),
});

export type Answer = z.infer<typeof answerSchema> & { slug: string; body: string };

/** Cluster order and the treatment page each cluster belongs to. */
export const CLUSTERS: { name: string; pillar: string; blurb: string }[] = [
  { name: "Blocked heart arteries", pillar: "/treatments/bypass-surgery/", blurb: "Bypass, stents, angiography reports, cost and recovery." },
  { name: "Heart valves", pillar: "/treatments/valve-surgery/", blurb: "Leaking or narrow valves, repair or replacement, and the type of valve." },
  { name: "Children's heart surgery", pillar: "/treatments/childrens-heart-surgery/", blurb: "Heart conditions present from birth, holes in the heart and timing." },
  { name: "Minimally invasive surgery", pillar: "/treatments/minimally-invasive-surgery/", blurb: "Heart surgery through smaller cuts, and what recovery really looks like." },
  { name: "Vascular surgery", pillar: "/treatments/vascular-surgery/", blurb: "Leg artery blockages, aneurysms, varicose veins and which surgeon to see." },
  { name: "Lung and chest surgery", pillar: "/treatments/lung-and-chest-surgery/", blurb: "Lung nodules, fluid or pus around the lung, and the chest surgeon's role." },
  { name: "Choosing a specialist and recovery", pillar: "/treatments/check-ups-second-opinion/", blurb: "Cardiologist or surgeon, second opinions, follow-up care and diet." },
];

const DIR = path.join(process.cwd(), "content");
let cache: Answer[] | null = null;

export function loadAnswers(): Answer[] {
  if (cache) return cache;
  const files = fs.readdirSync(DIR).filter((f) => /^answers--.+\.md$/.test(f));
  cache = files
    .map((f) => {
      const { data, content } = matter.read(path.join(DIR, f));
      const a = answerSchema.parse(data);
      return { ...a, slug: f.replace(/^answers--|\.md$/g, ""), body: content };
    })
    .sort((a, b) => a.order - b.order);
  return cache;
}

export function loadAnswer(slug: string): Answer | undefined {
  return loadAnswers().find((a) => a.slug === slug);
}

/** Answers whose cluster belongs to a treatment page (the pillar). */
export function answersForPillar(url: string): Answer[] {
  return loadAnswers().filter((a) => a.pillar === url);
}
