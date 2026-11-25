import Link from "next/link";
import { loadAnswers, CLUSTERS } from "@/lib/answers";
import { slugify } from "@/lib/md";
import { Icon, CLUSTER_ICON } from "@/components/icons";
import { AnswerCard } from "@/components/pages/answer";
import { Byline } from "@/components/byline";
import { loadTreatments } from "@/lib/content";

export function AnswersIndexPage() {
  const all = loadAnswers();
  const treatments = loadTreatments();
  const reviewed = all.reduce((m, a) => (a.lastReviewed > m ? a.lastReviewed : m), "2026-11-25");
  return (
    <>
      <section className="ax-hero" id="an-hero" data-hdr="l">
        <div className="wrap">
          <div className="tt-crumb an-fade">
            <Link href="/">Home</Link>
            <i></i>
            <span>Patient answers</span>
          </div>
          <h1 className="an-fade" style={{ "--d": ".1s" }}>
            Real questions,
            <br />
            <em>clear answers.</em>
          </h1>
          <p className="lead an-fade" style={{ "--d": ".25s" }}>
            The questions patients and families ask us, and ask Google and ChatGPT, about heart,
            lung and vascular surgery. Each one is answered on its own page, in plain words, and
            medically reviewed by Dr. Anand Yadav.
          </p>
          <nav className="ax-nav an-fade" style={{ "--d": ".4s" }} aria-label="Topics">
            {CLUSTERS.map((c) => (
              <a key={c.name} className="an-chip" href={`#${slugify(c.name)}`}>
                <Icon name={CLUSTER_ICON[c.name] ?? "heart"} />
                {c.name}
              </a>
            ))}
          </nav>
          <Byline reviewed={reviewed} />
        </div>
      </section>

      {CLUSTERS.map((c) => {
        const list = all.filter((a) => a.category === c.name);
        if (!list.length) return null;
        const t = treatments.find((x) => x.url === c.pillar);
        return (
          <section key={c.name} className="ax-cl" id={slugify(c.name)} data-hdr="l">
            <div className="wrap">
              <div className="ax-ch" data-rv={true}>
                <span className="ib">
                  <Icon name={CLUSTER_ICON[c.name] ?? "heart"} />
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
                {list.map((a, i) => (
                  <AnswerCard key={a.slug} a={a} dl={(i % 3) * 0.05} />
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
