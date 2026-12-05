import type { Metadata } from "next";
import "@/styles/shared.css";
import "@/styles/services.css";
import { pageMeta } from "@/lib/meta";
import { JsonLd } from "@/components/json-ld";
import { entityNodes, breadcrumbSchema, faqSchema, pageNode, jsonLd } from "@/lib/schema";
import { loadContent } from "@/lib/content";
import { ServicesPage } from "@/components/pages/services";
import ServicesFx from "@/components/fx/services";

export function generateMetadata(): Metadata {
  return pageMeta("/services/", "services.md");
}

export default function Page() {
  const c = loadContent("services.md");
  return (
    <>
      <JsonLd
        json={jsonLd([
          ...entityNodes(),
          pageNode({ url: "/services/", title: c.title, description: c.description, type: "MedicalWebPage", medical: true }),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Services", url: "/services/" },
          ]),
          faqSchema(c.faqs, "/services/"),
        ])}
      />
      <ServicesPage faqs={c.faqs} />
      <ServicesFx />
    </>
  );
}
