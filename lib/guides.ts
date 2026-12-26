import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

const guideSchema = z.object({
  title: z.string(),
  url: z.string(),
  description: z.string(),
  h1: z.string(),
  order: z.number(),
  role: z.enum(["pillar", "support"]),
  cluster: z.string(),
  category: z.string(),
  icon: z.string(),
  primaryKeyword: z.string(),
  keywords: z.array(z.string()).default([]),
  excerpt: z.string(),
  treatment: z.string().optional(),
  pillar: z.string(),
  related: z.array(z.string()).default([]),
  answers: z.array(z.string()).default([]),
  about: z.object({ type: z.string(), name: z.string(), condition: z.string().optional() }),
  published: z.string(),
  lastReviewed: z.string(),
});

export type Guide = z.infer<typeof guideSchema> & { slug: string; body: string };

/** Topic groups on the Patient Guides page, in display order. */
export const GUIDE_CLUSTERS: { name: string; icon: string; treatment: string; blurb: string }[] = [
  {
    name: "Coronary artery disease and heart attack",
    icon: "heart",
    treatment: "/treatments/check-ups-second-opinion/",
    blurb: "Causes, warning signs, tests, and how medicines, stents and bypass fit together.",
  },
  {
    name: "Bypass surgery (CABG)",
    icon: "scalpel",
    treatment: "/treatments/bypass-surgery/",
    blurb: "Why bypass is advised, what happens at each stage and how recovery goes.",
  },
  {
    name: "Angioplasty, stents and heart tests",
    icon: "heart",
    treatment: "/treatments/angioplasty/",
    blurb: "How stents work, which tests guide treatment, medicines afterwards and recovery.",
  },
  {
    name: "Heart valve disease",
    icon: "valve",
    treatment: "/treatments/valve-surgery/",
    blurb: "Narrowed and leaking valves, repair or replacement, TAVI, INR care and pregnancy planning.",
  },
  {
    name: "Children's heart conditions",
    icon: "child",
    treatment: "/treatments/childrens-heart-surgery/",
    blurb: "Heart conditions present from birth, warning signs in babies, treatment choices and preparing a child for surgery.",
  },
  {
    name: "Minimally invasive heart surgery",
    icon: "scalpel",
    treatment: "/treatments/minimally-invasive-surgery/",
    blurb: "Smaller-incision bypass, valve and ASD surgery, who it suits, recovery compared with sternotomy, and keyhole chest surgery.",
  },
  {
    name: "Aorta and arterial disease",
    icon: "vessel",
    treatment: "/treatments/vascular-surgery/",
    blurb: "Aneurysm, aortic dissection, carotid narrowing and leg artery disease: warning signs, scans and treatment.",
  },
  {
    name: "Veins, clots and leg circulation",
    icon: "walk",
    treatment: "/treatments/vascular-surgery/",
    blurb: "Varicose veins, DVT, venous ulcers, the diabetic foot and dialysis access, with tests and treatment options.",
  },
  {
    name: "Lung and chest surgery",
    icon: "lungs",
    treatment: "/treatments/lung-and-chest-surgery/",
    blurb: "Lung nodules and cancer, fluid or pus around the lung, collapsed lung, chest injuries, chest tumours and lung damage after TB.",
  },
  {
    name: "Life after heart surgery",
    icon: "walk",
    treatment: "/treatments/follow-up-care/",
    blurb: "Wound care, medicines, walking, driving, emotional recovery and protecting grafts and valves for the long term.",
  },
];

const DIR = path.join(process.cwd(), "content");
let cache: Guide[] | null = null;

export function loadGuides(): Guide[] {
  if (cache) return cache;
  const files = fs.readdirSync(DIR).filter((f) => /^patient-guides--.+\.md$/.test(f));
  cache = files
    .map((f) => {
      const { data, content } = matter.read(path.join(DIR, f));
      const g = guideSchema.parse(data);
      return { ...g, slug: f.replace(/^patient-guides--|\.md$/g, ""), body: content };
    })
    .sort((a, b) => a.order - b.order);
  return cache;
}

export function loadGuide(slug: string): Guide | undefined {
  return loadGuides().find((g) => g.slug === slug);
}

/** Most recent review date across all guides (for the index page and sitemap). */
export function latestGuideReview(): string {
  return loadGuides()
    .map((g) => g.lastReviewed)
    .sort()
    .pop() as string;
}
