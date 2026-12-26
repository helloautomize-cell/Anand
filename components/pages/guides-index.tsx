import Link from "next/link";
import { loadGuides, latestGuideReview, GUIDE_CLUSTERS } from "@/lib/guides";
import { slugify } from "@/lib/md";
import { Icon } from "@/components/icons";
import { GuideCard } from "@/components/pages/guide-card";
import { Byline } from "@/components/byline";
import { loadTreatments } from "@/lib/content";
import { waLink } from "@/lib/whatsapp";
import { phonesDisplay, TEL_PRIMARY } from "@/lib/site";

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
            In-depth guides on coronary artery disease, heart attack, bypass surgery, angioplasty, heart valve
            disease, children's heart conditions, minimally invasive heart surgery, diseases of the aorta,
            arteries and veins, lung and chest surgery, and recovery after heart surgery. Each one walks through
            causes, tests, treatment and recovery in plain words, and is medically reviewed by Dr. Anand Yadav.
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
      <section className="wrap" data-hdr="l" id="cta" style={{ paddingTop: "70px", paddingBottom: "30px" }}>
        <div className="cta" data-rv={true}>
          <div className="glow"></div>
          <svg className="e" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0 60h420l14-16 14 16h20l12-50 16 90 12-40h692" fill="none" stroke="#FF9A9B" strokeWidth="2" />
          </svg>
          <span className="lab">Read enough?</span>
          <h2>
            Guides explain.
            <br />
            <em>A consultation decides.</em>
          </h2>
          <p>Bring your reports and questions. Dr. Yadav will tell you what applies to you and what to do next.</p>
          <div className="acts">
            <a className="btn b-red" data-cur={true} href={waLink("Hello, I would like to book a consultation with Dr. Anand Yadav.")} target="_blank" rel="noopener">
              Book a consultation
              <span className="ar">
                <svg viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
                <svg viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
              </span>
            </a>
            <a className="btn b-line" href={TEL_PRIMARY}>
              Call {phonesDisplay.primary}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
