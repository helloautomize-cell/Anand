import { abs, seo, site } from "./site";
import { CLINIC_SERVICES } from "./clinic-services";
import type { Faq, Treatment } from "./content";
import { lastmod, publishedDate } from "./lastmod";

/**
 * JSON-LD graph builders. Stable @ids:
 *   #organization = the practice (brand)
 *   #clinic       = the consulting location (MedicalClinic, LocalBusiness)
 *   /about/#physician = Dr. Anand Yadav (Physician + Person)
 *   #website      = the website
 *   <url>#webpage, #breadcrumb, #faq, #procedure = page nodes
 */
const ORG_ID = `${abs("/")}#organization`;
const CLINIC_ID = `${abs("/")}#clinic`;
export const DOCTOR_ID = `${abs("/about/")}#physician`;
const WEBSITE_ID = `${abs("/")}#website`;

/** Relative price level only: no fee or cost figure is published. */
const PRICE_RANGE = "₹₹";
const SPECIALTY = seo.medicalSpecialty;
const LOGO = abs("/img/logo.png");
const OG = abs("/img/og-card.png");
const DOCTOR_IMG = abs(site.doctor.photo);

const ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: `${site.address.line1}, ${site.address.line2}`,
  addressLocality: site.address.city,
  addressRegion: site.address.region,
  postalCode: site.address.postalCode,
  addressCountry: "IN",
};
const GEO = {
  "@type": "GeoCoordinates",
  latitude: site.geo.lat,
  longitude: site.geo.lng,
};
const HOURS = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "10:00",
    closes: "19:30",
  },
];
const AREA_SERVED = [
  {
    "@type": "City",
    name: "Bhopal",
    containedInPlace: {
      "@type": "State",
      name: "Madhya Pradesh",
      containedInPlace: { "@type": "Country", name: "India", identifier: "IN" },
    },
  },
  { "@type": "State", name: "Madhya Pradesh" },
];
const BHOPAL = { "@type": "PostalAddress", addressLocality: "Bhopal", addressRegion: "Madhya Pradesh", addressCountry: "IN" };

const KNOWS_ABOUT = [
  "Cardiothoracic and vascular surgery",
  "Coronary artery bypass grafting (CABG)",
  "Beating-heart (off-pump) bypass surgery",
  "Coronary artery disease",
  "Triple vessel disease",
  "Angioplasty and stents (second opinion)",
  "Heart valve repair",
  "Heart valve replacement",
  "Rheumatic heart disease",
  "Congenital heart disease",
  "Hole in the heart (ASD, VSD)",
  "Minimally invasive cardiac surgery",
  "Peripheral artery disease",
  "Varicose veins",
  "Aortic aneurysm",
  "AV fistula for dialysis",
  "Lung and chest surgery",
  "VATS (video-assisted thoracoscopic surgery)",
  "Pleural effusion and empyema",
  "Lung nodules",
  "Cardiac rehabilitation",
];

const ref = (id: string) => ({ "@id": id });

export function orgSchema() {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: site.brand,
    alternateName: [site.shortName, "Anand Heart Centre"],
    url: abs("/"),
    description: `${site.brand}: a Heart, Lung and Vascular Clinic led by ${site.doctor.name}, Cardiothoracic and Vascular Surgeon in ${site.address.city}, for heart, valve, children's heart, vascular, lung and chest surgery, check-ups, second opinions and follow-up care.`,
    logo: { "@type": "ImageObject", url: LOGO, contentUrl: LOGO },
    image: OG,
    founder: ref(DOCTOR_ID),
    email: site.email,
    telephone: site.phones.primary,
    address: ADDRESS,
    sameAs: seo.sameAs,
  };
}

export function clinicSchema() {
  return {
    "@type": ["MedicalClinic", "LocalBusiness"],
    "@id": CLINIC_ID,
    name: site.brand,
    alternateName: [site.shortName, "Anand Heart Centre", "Dr. Anand Yadav Heart Clinic"],
    description: `Heart, Lung and Vascular Clinic consultations with ${site.doctor.name} in Chuna Bhatti, Kolar Road, Bhopal. Consultation, lab and blood tests, ECG, echo, TMT, radiology and pharmacy under one roof.`,
    url: abs("/"),
    image: abs("/img/signboard.webp"),
    logo: LOGO,
    telephone: site.phones.primary,
    email: site.email,
    priceRange: PRICE_RANGE,
    currenciesAccepted: "INR",
    medicalSpecialty: SPECIALTY,
    address: ADDRESS,
    geo: GEO,
    hasMap: site.maps.link,
    openingHoursSpecification: HOURS,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "appointments",
      telephone: site.phones.primary,
      url: `https://wa.me/${site.whatsapp}`,
      availableLanguage: ["en", "hi"],
    },
    areaServed: AREA_SERVED,
    availableService: [
      ...TREATMENT_LIST.map((t) => ({
        "@type": t.therapy ? "MedicalTherapy" : "MedicalProcedure",
        name: t.name,
        url: abs(t.url),
      })),
      ...CLINIC_SERVICES.map((service) => ({
        "@type": service.schemaType,
        name: service.name,
        description: service.short,
        url: `${abs("/services/")}#${service.slug}`,
      })),
    ],
    isAcceptingNewPatients: true,
    knowsLanguage: ["en", "hi"],
    founder: ref(DOCTOR_ID),
    employee: ref(DOCTOR_ID),
    parentOrganization: ref(ORG_ID),
    sameAs: seo.sameAs,
  };
}

function credentials() {
  const deg = (name: string, by: string) => ({
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "degree",
    name,
    recognizedBy: { "@type": "CollegeOrUniversity", name: by },
  });
  return [
    deg("MBBS (1991)", "Gandhi Medical College, Bhopal"),
    deg("MS, General Surgery (2001)", "Grant Medical College and JJ Hospital, Mumbai"),
    {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "degree",
      name: "DNB, General Surgery",
      recognizedBy: { "@type": "Organization", name: "National Board of Examinations" },
    },
    deg("MCh, Cardiothoracic and Vascular Surgery (2005)", "SMS Medical College, Jaipur"),
    {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "certificate",
      name: "Fellowship in Adult Cardiac Surgery, South Australia (2010 to 2011)",
    },
    {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "Professional fellowship",
      name: "FACC, Fellow of the American College of Cardiology",
      recognizedBy: { "@type": "Organization", name: "American College of Cardiology" },
    },
    {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "Medical registration",
      name: `${site.doctor.registrationCouncil} Registration No. ${site.doctor.registrationNumber}`,
      recognizedBy: { "@type": "Organization", name: site.doctor.registrationCouncil },
    },
  ];
}

export function physicianSchema() {
  return {
    "@type": ["Physician", "Person"],
    "@id": DOCTOR_ID,
    name: site.doctor.name,
    alternateName: ["Anand Yadav", "Dr. Anand Yadav, MCh (CTVS)"],
    honorificPrefix: "Dr.",
    honorificSuffix: site.doctor.credentialsShort,
    jobTitle: site.doctor.role,
    description: `${site.doctor.name} is a Cardiothoracic and Vascular Surgeon in ${site.address.city} with ${site.doctor.experienceYears} years of experience in heart surgery. MBBS in 1991, MS General Surgery in 2001 and MCh CTVS in 2005. He was a consultant at BMHRC from 2006 to 2010, completed an adult cardiac surgery fellowship in Australia from 2010 to 2011, and his past experience includes Chief Registrar at Flinders Medical Centre, Adelaide, Australia, Visiting Surgeon at Mayo Clinic, Rochester, USA, and Visiting Surgeon at Swedish Medical Center, Denver, USA. Associate Professor, Department of General Surgery, LN Medical College, Bhopal, and visiting cardiac surgeon at Carewell Hospital and Manoria Hospital, Bhopal.`,
    url: abs("/about/"),
    image: { "@type": "ImageObject", url: DOCTOR_IMG, contentUrl: DOCTOR_IMG, caption: site.doctor.name },
    telephone: site.phones.primary,
    address: ADDRESS,
    geo: GEO,
    openingHoursSpecification: HOURS,
    priceRange: PRICE_RANGE,
    areaServed: AREA_SERVED,
    medicalSpecialty: SPECIALTY,
    qualification: site.doctor.qualifications.join(", "),
    identifier: {
      "@type": "PropertyValue",
      propertyID: `${site.doctor.registrationCouncil} Registration`,
      value: site.doctor.registrationNumber,
    },
    hasCredential: credentials(),
    alumniOf: seo.alumniOf.map((name) => ({ "@type": "CollegeOrUniversity", name })),
    memberOf: [{ "@type": "Organization", name: "American College of Cardiology (Fellow)" }],
    affiliation: site.doctor.currentRoles
      .filter((r) => r.type === "CollegeOrUniversity")
      .map((r) => ({ "@type": "CollegeOrUniversity", name: `${r.name}, Bhopal`, address: BHOPAL })),
    hospitalAffiliation: [
      ...site.doctor.currentRoles.filter((r) => r.type === "Hospital").map((r) => r.name),
      ...site.doctor.visitingHospitals,
    ].map((name) => ({ "@type": "Hospital", name: `${name}, Bhopal`, address: BHOPAL })),
    knowsAbout: KNOWS_ABOUT,
    knowsLanguage: site.doctor.languages,
    isAcceptingNewPatients: true,
    worksFor: ref(CLINIC_ID),
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: site.brand,
    url: abs("/"),
    inLanguage: "en-IN",
    publisher: ref(ORG_ID),
  };
}

/** The site-wide entity nodes every page carries. */
export function entityNodes() {
  return [orgSchema(), clinicSchema(), physicianSchema(), websiteSchema()];
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${abs(items[items.length - 1].url)}#breadcrumb`,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.url),
    })),
  };
}

const clean = (s: string) =>
  s
    .replace(/\[CONFIRM[^\]]*\]/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\*\*?([^*]+)\*\*?/g, "$1")
    .trim();

export function faqSchema(faqs: Faq[], url?: string) {
  if (!faqs.length) return null;
  return {
    "@type": "FAQPage",
    ...(url ? { "@id": `${abs(url)}#faq`, isPartOf: ref(`${abs(url)}#webpage`) } : {}),
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: clean(f.q),
      acceptedAnswer: { "@type": "Answer", text: clean(f.a) },
    })),
  };
}

// ── Treatments ────────────────────────────────────────────────────────────────

type Cond = { name: string; alt?: string[] };
type TreatmentInfo = {
  slug: string;
  url: string;
  name: string;
  therapy?: boolean;
  procedureType: "SurgicalProcedure" | "PercutaneousProcedure" | "NoninvasiveProcedure";
  bodyLocation: string;
  alternateName: string[];
  howPerformed: string;
  preparation: string;
  followup: string;
  conditions: Cond[];
};

const CAD: Cond = {
  name: "Coronary artery disease",
  alt: ["Blocked heart arteries", "Triple vessel disease", "Left main coronary artery disease", "Dil ki nas band hona"],
};

export const TREATMENT_LIST: TreatmentInfo[] = [
  {
    slug: "bypass-surgery",
    url: "/treatments/bypass-surgery/",
    name: "Coronary artery bypass grafting (bypass surgery)",
    procedureType: "SurgicalProcedure",
    bodyLocation: "Heart (coronary arteries)",
    alternateName: ["Bypass surgery", "CABG", "Heart bypass surgery", "Beating-heart bypass", "OPCAB"],
    howPerformed:
      "Under general anaesthesia, a graft from the chest wall artery, the forearm artery or a leg vein is joined beyond each blocked coronary artery, either with the heart-lung machine or on a beating heart.",
    preparation:
      "Coronary angiography, echocardiography, ECG, blood tests, chest X-ray and, in some patients, lung function tests and a carotid Doppler.",
    followup:
      "One to two days in the cardiac ICU and about a week in hospital, gradual walking at home, no heavy lifting for six to eight weeks, cardiac rehabilitation and long-term medicines.",
    conditions: [CAD, { name: "Angina", alt: ["Seene mein dard", "Chest pain on effort"] }],
  },
  {
    slug: "angioplasty",
    url: "/treatments/angioplasty/",
    name: "Angioplasty and stents",
    procedureType: "PercutaneousProcedure",
    bodyLocation: "Heart (coronary arteries)",
    alternateName: ["Percutaneous coronary intervention", "PCI", "PTCA", "Coronary stent"],
    howPerformed:
      "Under local anaesthesia, a thin tube is passed from the wrist or groin to the heart artery, a balloon widens the narrowing and a stent is usually left to hold it open.",
    preparation: "Coronary angiography, ECG, echocardiography, kidney function and blood tests.",
    followup:
      "A short hospital stay, two blood-thinning medicines taken exactly as prescribed, control of risk factors and regular follow-up.",
    conditions: [CAD, { name: "Angina", alt: ["Seene mein dard"] }],
  },
  {
    slug: "valve-surgery",
    url: "/treatments/valve-surgery/",
    name: "Heart valve repair and replacement",
    procedureType: "SurgicalProcedure",
    bodyLocation: "Heart valves (mitral, aortic, tricuspid and pulmonary)",
    alternateName: ["Heart valve surgery", "Valve replacement surgery", "Mitral valve repair", "Aortic valve replacement"],
    howPerformed:
      "Under general anaesthesia with the heart-lung machine, the damaged valve is repaired or replaced with a mechanical or tissue valve, through the breastbone or a smaller cut in suitable patients.",
    preparation:
      "Echocardiography, transoesophageal echo in some patients, ECG, chest X-ray, coronary angiography when indicated, blood tests and a dental check.",
    followup:
      "One to two days in the ICU and about a week in hospital, INR checks if a mechanical valve is used, dental care, regular echocardiography and follow-up.",
    conditions: [
      { name: "Heart valve disease", alt: ["Valvular heart disease", "Mitral stenosis", "Aortic stenosis", "Mitral regurgitation", "Leaking heart valve"] },
      { name: "Rheumatic heart disease" },
    ],
  },
  {
    slug: "childrens-heart-surgery",
    url: "/treatments/childrens-heart-surgery/",
    name: "Children's heart surgery",
    procedureType: "SurgicalProcedure",
    bodyLocation: "Heart and great vessels",
    alternateName: ["Paediatric cardiac surgery", "Congenital heart surgery", "Hole in the heart surgery"],
    howPerformed:
      "Under general anaesthesia, usually with the heart-lung machine, holes are closed with a patch, valves are repaired and narrow areas widened. Some defects are closed with a catheter device instead.",
    preparation: "Echocardiography, pulse oximetry, ECG, chest X-ray and, for complex conditions, CT or cardiac catheterisation.",
    followup: "Paediatric cardiac ICU care, about a week in hospital, wound care and regular echocardiography, sometimes into adult life.",
    conditions: [
      {
        name: "Congenital heart disease",
        alt: ["Ventricular septal defect", "Atrial septal defect", "Patent ductus arteriosus", "Tetralogy of Fallot", "Dil mein chhed"],
      },
    ],
  },
  {
    slug: "minimally-invasive-surgery",
    url: "/treatments/minimally-invasive-surgery/",
    name: "Minimally invasive heart surgery",
    procedureType: "SurgicalProcedure",
    bodyLocation: "Heart, reached through the side of the chest or a partial opening of the breastbone",
    alternateName: ["Minimally invasive cardiac surgery", "MICS", "Keyhole heart surgery", "MIDCAB", "Mini-sternotomy"],
    howPerformed:
      "Under general anaesthesia, the heart is reached through a small cut between the ribs or a partial sternotomy, with long instruments and sometimes a camera; the heart-lung machine is often connected through the groin vessels.",
    preparation: "Echocardiography, transoesophageal echo, CT scan of the chest, aorta and groin vessels, angiography when indicated and lung function tests.",
    followup: "Often a shorter hospital stay, early walking and, in many patients, an earlier return to driving and lifting than after a full sternotomy.",
    conditions: [
      { name: "Heart valve disease" },
      { name: "Atrial septal defect" },
      CAD,
    ],
  },
  {
    slug: "vascular-surgery",
    url: "/treatments/vascular-surgery/",
    name: "Vascular surgery",
    procedureType: "SurgicalProcedure",
    bodyLocation: "Arteries and veins of the legs and arms, and the aorta",
    alternateName: ["Peripheral vascular surgery", "Leg artery bypass", "Endovenous ablation", "Aneurysm repair", "AV fistula surgery"],
    howPerformed:
      "Depending on the problem: opening an artery from inside with a balloon or stent, bypassing a blockage with a graft, sealing a faulty vein with laser or radiofrequency, repairing an aneurysm, or creating an AV fistula.",
    preparation: "Ankle-brachial index, arterial or venous Doppler, CT angiography and blood tests including sugar and kidney function.",
    followup: "Early walking, wound and foot care, daily medicines to protect the vessels and follow-up scans where needed.",
    conditions: [
      { name: "Peripheral artery disease", alt: ["Blocked leg arteries", "Claudication", "Chalne par pair mein dard"] },
      { name: "Varicose veins" },
      { name: "Aortic aneurysm" },
      { name: "Diabetic foot" },
    ],
  },
  {
    slug: "lung-and-chest-surgery",
    url: "/treatments/lung-and-chest-surgery/",
    name: "Lung and chest surgery",
    procedureType: "SurgicalProcedure",
    bodyLocation: "Lungs, pleura, chest wall and mediastinum",
    alternateName: ["Thoracic surgery", "VATS", "Video-assisted thoracoscopic surgery", "Decortication", "Lobectomy"],
    howPerformed:
      "Under general anaesthesia, through two or three small cuts with a camera (VATS) or through an open thoracotomy, to remove lung nodules or diseased lung, clear pus or fluid, treat a collapsed lung or repair chest injuries.",
    preparation: "Chest X-ray and CT, PET-CT or biopsy when needed, bronchoscopy, lung function tests, ECG and echocardiography.",
    followup: "A chest drain for a few days, breathing exercises and early walking, pain control and gradual return to activity.",
    conditions: [
      { name: "Pulmonary nodule", alt: ["Lung nodule", "Phephde mein gaanth"] },
      { name: "Pleural effusion" },
      { name: "Empyema" },
      { name: "Pneumothorax", alt: ["Collapsed lung"] },
    ],
  },
  {
    slug: "check-ups-second-opinion",
    url: "/treatments/check-ups-second-opinion/",
    name: "Heart check-up and second opinion",
    therapy: true,
    procedureType: "NoninvasiveProcedure",
    bodyLocation: "Heart",
    alternateName: ["Cardiac check-up", "Second opinion before heart surgery", "ECG, echo and TMT"],
    howPerformed: "A consultation with review of earlier reports and images, with ECG, echocardiography and treadmill test (TMT) at the clinic as needed.",
    preparation: "Bring angiography CD and report, echo, ECG and TMT reports, discharge summaries, blood tests and a medicine list.",
    followup: "A clear written plan: medicines and lifestyle, further tests, a referral, or a discussion about a procedure or surgery.",
    conditions: [CAD, { name: "Heart valve disease" }],
  },
  {
    slug: "follow-up-care",
    url: "/treatments/follow-up-care/",
    name: "Follow-up care and cardiac rehabilitation",
    therapy: true,
    procedureType: "NoninvasiveProcedure",
    bodyLocation: "Heart, lungs and blood vessels",
    alternateName: ["Cardiac rehabilitation", "Follow-up after heart surgery", "Recovery after bypass surgery"],
    howPerformed: "Scheduled reviews with wound checks, ECG and echocardiography, medicine and INR adjustment, and supervised exercise and lifestyle advice.",
    preparation: "Bring the discharge summary, INR notebook, echo reports and medicine list.",
    followup: "The first visit within one to two weeks of discharge, then around six weeks and three months, then every six to twelve months or as advised.",
    conditions: [CAD, { name: "Heart valve disease" }],
  },
];

export function treatmentInfo(slug: string): TreatmentInfo | undefined {
  return TREATMENT_LIST.find((t) => t.slug === slug);
}

const condNode = (c: Cond) => ({
  "@type": "MedicalCondition",
  name: c.name,
  ...(c.alt?.length ? { alternateName: c.alt } : {}),
});

export function treatmentSchema(t: Treatment) {
  const info = treatmentInfo(t.slug);
  return {
    "@type": info?.therapy ? "MedicalTherapy" : "MedicalProcedure",
    "@id": `${abs(t.url)}#procedure`,
    name: info?.name ?? t.name,
    ...(info ? { alternateName: info.alternateName } : {}),
    url: abs(t.url),
    description: t.description,
    procedureType: `https://schema.org/${info?.procedureType ?? "SurgicalProcedure"}`,
    bodyLocation: info?.bodyLocation ?? "Heart",
    ...(info
      ? {
          howPerformed: info.howPerformed,
          preparation: info.preparation,
          followup: info.followup,
          relevantSpecialty: SPECIALTY.map((s) => `https://schema.org/${s}`),
        }
      : {}),
    provider: ref(CLINIC_ID),
  };
}

/** MedicalCondition nodes a treatment page is about. */
export function treatmentConditions(slug: string) {
  return (treatmentInfo(slug)?.conditions ?? []).map(condNode);
}

// ── Page nodes ────────────────────────────────────────────────────────────────

type PageType = "WebPage" | "ContactPage" | "ProfilePage" | "CollectionPage" | "MedicalWebPage";

export function pageNode(opts: {
  url: string;
  title: string;
  description?: string;
  type?: PageType;
  medical?: boolean;
  mainEntity?: string;
  about?: object | object[];
  headline?: string;
  keywords?: string[];
  lastReviewed?: string;
}) {
  const u = abs(opts.url);
  const type = opts.type ?? "WebPage";
  const reviewed = opts.lastReviewed ?? lastmod(opts.url);
  const about =
    opts.about ?? (type === "ProfilePage" ? ref(DOCTOR_ID) : ref(CLINIC_ID));
  return {
    "@type": type,
    "@id": `${u}#webpage`,
    url: u,
    name: opts.title.split("|")[0].trim(),
    ...(opts.headline ? { headline: opts.headline } : {}),
    ...(opts.description ? { description: opts.description } : {}),
    inLanguage: "en-IN",
    isPartOf: ref(WEBSITE_ID),
    about,
    breadcrumb: ref(`${u}#breadcrumb`),
    primaryImageOfPage: { "@type": "ImageObject", url: OG },
    datePublished: publishedDate(opts.url),
    dateModified: lastmod(opts.url),
    reviewedBy: ref(DOCTOR_ID),
    ...(opts.medical
      ? {
          author: ref(DOCTOR_ID),
          publisher: ref(ORG_ID),
          lastReviewed: reviewed,
          audience: { "@type": "MedicalAudience", audienceType: "Patient" },
          specialty: `https://schema.org/${seo.medicalSpecialty[0]}`,
        }
      : {}),
    ...(opts.keywords?.length ? { keywords: opts.keywords.join(", ") } : {}),
    ...(opts.mainEntity ? { mainEntity: ref(opts.mainEntity) } : {}),
  };
}

export function itemListSchema(url: string, items: { name: string; url: string }[]) {
  return {
    "@type": "ItemList",
    "@id": `${abs(url)}#list`,
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      url: abs(it.url),
    })),
  };
}

/** Serialize a list of graph nodes into a JSON-LD script tag body. */
export function jsonLd(nodes: (object | null)[]): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": nodes.filter((n): n is object => n !== null),
  });
}
