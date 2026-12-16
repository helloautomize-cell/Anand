import Link from "next/link";
import { loadGuides, latestGuideReview, GUIDE_CLUSTERS } from "@/lib/guides";
import { slugify } from "@/lib/md";
import { Icon } from "@/components/icons";
import { GuideCard } from "@/components/pages/guide-card";
import { Byline } from "@/components/byline";
import { loadTreatments } from "@/lib/content";

export function GuidesIndexPage() {
  const all = loadGuides();
  const treatments = loadTreatments();
  return (
    <>
      <section className="ax-hero" id="an-hero" data-hdr="l">
        <div className="wrap">
          <div className="tt-crumb an-fade">
            <Link href="/">Home</Link>
            <i></i>
            <span>Patient guides</span>
          </div>
          <h1 className="an-fade" style={{ "--d": ".1s" }}>
            Patient guides:
            <br />
            <em>heart care explained.</em>
          </h1>
          <p className="lead an-fade" style={{ "--d": ".25s" }}>
            In-depth guides on coronary artery disease, heart attack, bypass surgery, angioplasty and heart valve
            disease. Each one walks through causes, tests, treatment and recovery in plain words, and is medically
            reviewed by Dr. Anand Yadav.
          </p>
          <nav className="ax-nav an-fade" style={{ "--d": ".4s" }} aria-label="Topics">
            {GUIDE_CLUSTERS.map((c) => (
              <a key={c.name} className="an-chip" href={`#${slugify(c.name)}`}>
                <Icon name={c.icon} />
                {c.name}
              </a>
            ))}
          </nav>
          <Byline reviewed={latestGuideReview()} />
        </div>
      </section>

      {GUIDE_CLUSTERS.map((c) => {
        const list = all
          .filter((g) => g.cluster === c.name)
          .sort((a, b) => (a.role === b.role ? a.order - b.order : a.role === "pillar" ? -1 : 1));
        if (!list.length) return null;
        const t = treatments.find((x) => x.url === c.treatment);
        return (
          <section key={c.name} className="ax-cl" id={slugify(c.name)} data-hdr="l">
            <div className="wrap">
              <div className="ax-ch" data-rv={true}>
                <span className="ib">
                  <Icon name={c.icon} />
                </span>
                <div>
                  <h2>{c.name}</h2>
                  <p>{c.blurb}</p>
                </div>
                {t && (
                  <Link className="an-chip" href={t.url}>
                    <Icon name="stethoscope" />
                    {t.name}
                  </Link>
                )}
              </div>
              <div className="an-relg">
                {list.map((g, i) => (
                  <GuideCard key={g.slug} g={g} dl={(i % 3) * 0.05} />
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
