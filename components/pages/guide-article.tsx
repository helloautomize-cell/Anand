import Link from "next/link";
import type { ReactNode } from "react";
import type { Guide } from "@/lib/guides";
import { GUIDE_CLUSTERS, loadGuide } from "@/lib/guides";
import { loadAnswer, type Answer } from "@/lib/answers";
import { loadTreatments } from "@/lib/content";
import { inline, parseBlocks, parseQa, plain, readMinutes, slugify, splitSections } from "@/lib/md";
import { Icon, iconFor } from "@/components/icons";
import { AuthorBox, Byline, ReviewerNote } from "@/components/byline";
import { fmtDate } from "@/components/reviewed";
import { AnswerCard } from "@/components/pages/answer";
import { GuideCard } from "@/components/pages/guide-card";
import { waLink } from "@/lib/whatsapp";
import { phonesDisplay, TEL_PRIMARY } from "@/lib/site";

const SPECIAL = {
  quick: /^quick answer$/i,
  key: /^key points$/i,
  faq: /^frequently asked questions$/i,
  disc: /^medical disclaimer$/i,
  warn: /^(when .*emergency|what should you do)/i,
};

function Arrow() {
  return (
    <span className="ar">
      <svg viewBox="0 0 16 16">
        <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
      <svg viewBox="0 0 16 16">
        <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    </span>
  );
}

/**
 * Renders guide text. Sections are already under an h2, so a "###" heading
 * becomes an h3 (the shared Md renderer would emit an h4 and skip a level).
 */
function GuideMd({ source }: { source: string }) {
  const blocks = parseBlocks(source);
  return (
    <>
      {blocks.map((b, bi): ReactNode => {
        const key = `b${bi}`;
        switch (b.t) {
          case "h2":
          case "h3":
            return (
              <h3 key={key} id={slugify(plain(b.text))} className="md-h">
                {inline(b.text, key)}
              </h3>
            );
          case "p":
            return <p key={key}>{inline(b.text, key)}</p>;
          case "ul":
            return (
              <ul key={key}>
                {b.items.map((it, ii) => (
                  <li key={ii}>
                    <span>{inline(it, `${key}-${ii}`)}</span>
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={key}>
                {b.items.map((it, ii) => (
                  <li key={ii}>
                    <span>{inline(it, `${key}-${ii}`)}</span>
                  </li>
                ))}
              </ol>
            );
          case "table":
            return (
              <div key={key} className="md-tw" role="region" aria-label="Table" tabIndex={0}>
                <table>
                  <thead>
                    <tr>
                      {b.head.map((h, hi) => (
                        <th key={hi} scope="col">
                          {inline(h, `${key}-h${hi}`)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, ri) => (
                      <tr key={ri}>
                        {r.map((c, ci) => (
                          <td key={ci} data-th={plain(b.head[ci] ?? "")}>
                            {inline(c, `${key}-${ri}-${ci}`)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </>
  );
}

/** Text between the H1 line and the first "##" heading. */
function intro(body: string): string {
  const first = body.search(/^##\s/m);
  const head = first === -1 ? body : body.slice(0, first);
  return head.replace(/^#\s+.+$/m, "").trim();
}

export function GuidePage({ g }: { g: Guide }) {
  const secs = splitSections(g.body);
  const get = (re: RegExp) => secs.find((s) => re.test(s.title));
  const quick = get(SPECIAL.quick);
  const faq = get(SPECIAL.faq);
  const disc = get(SPECIAL.disc);
  const flow = secs.filter((s) => ![SPECIAL.quick, SPECIAL.faq, SPECIAL.disc].some((re) => re.test(s.title)));
  const qa = faq ? parseQa(faq.body) : [];
  const treatment = loadTreatments().find((t) => t.url === g.treatment);
  const related = g.related.map((s) => loadGuide(s)).filter((x): x is Guide => Boolean(x));
  const answers = g.answers.map((s) => loadAnswer(s)).filter((x): x is Answer => Boolean(x));
  const minutes = readMinutes(g.body);
  const lead = intro(g.body);
  const toc = [
    ...flow.map((s) => ({ id: s.id, label: plain(s.title) })),
    ...(qa.length ? [{ id: "faq", label: "Frequently asked questions" }] : []),
  ];
  const artId = `g-${g.slug}`;

  return (
    <>
      <section className="an-hero" id="an-hero" data-hdr="l">
        <div className="wrap an-hg">
          <div>
            <div className="tt-crumb an-fade lg-crumb">
              <Link href="/">Home</Link>
              <i></i>
              <Link href="/patient-guides/">Patient guides</Link>
              <i></i>
              <span>{g.category}</span>
            </div>
            <h1 className="an-fade" style={{ "--d": ".1s" }}>
              {g.h1}
            </h1>
            <p className="lead an-fade" style={{ "--d": ".25s" }}>
              {g.description}
            </p>
            <div className="an-chips an-fade" style={{ "--d": ".4s" }}>
              <Link className="an-chip" href={`/patient-guides/#${slugify(g.cluster)}`}>
                <Icon name={GUIDE_CLUSTERS.find((c) => c.name === g.cluster)?.icon ?? "heart"} />
                {g.cluster}
              </Link>
              {treatment && (
                <Link className="an-chip" href={treatment.url}>
                  <Icon name="stethoscope" />
                  Treatment: {treatment.name}
                </Link>
              )}
              <span className="an-chip">
                <Icon name="clock" />
                {minutes} min read
              </span>
            </div>
          </div>
          <div className="an-art an-fade" style={{ "--d": ".15s" }} aria-hidden="true">
            <svg className="hring" viewBox="0 0 100 100">
              <g className="rot">
                <circle cx="50" cy="50" r="49" stroke="rgba(11,42,49,.16)" strokeWidth=".25" strokeDasharray=".6 1.6" />
                <circle cx="50" cy="1" r="1" fill="#D23133" />
              </g>
            </svg>
            <div className="disc">
              <Icon name={g.icon} />
              <span className="pul"></span>
            </div>
            <div className="fact f1">
              <Icon name="shield" />
              <span>
                <small>Reviewed by</small>Dr. Anand Yadav
              </span>
            </div>
            <div className="fact f2">
              <Icon name="calendar" />
              <span>
                <small>Last reviewed</small>
                {fmtDate(g.lastReviewed)}
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap an-wrap">
        {quick && (
          <div className="ar-qa" data-rv={true}>
            <h2 className="sr-only">Quick answer</h2>
            <span className="k" aria-hidden="true">
              <Icon name="info" />
              Quick answer
            </span>
            <p>{inline(quick.body.replace(/\s*\n\s*/g, " "), "qa")}</p>
          </div>
        )}

        <Byline reviewed={g.lastReviewed} published={g.published} minutes={minutes} />

        <div className="ar-body">
          <nav className="ar-toc" data-toc={artId} aria-label="On this page">
            <p className="ttl">
              On this page <span className="pct">0%</span>
            </p>
            <ol>
              {toc.map((x, i) => (
                <li key={x.id}>
                  <a href={`#${x.id}`} data-k={i} data-label={x.label}>
                    <b>{String(i + 1).padStart(2, "0")}</b>
                    <span>{x.label}</span>
                  </a>
                </li>
              ))}
            </ol>
            <div className="bar">
              <i></i>
            </div>
            <a
              className="ar-mini"
              data-cur={true}
              href={waLink(`Hello, I read "${g.h1}" on your website and would like to consult Dr. Anand Yadav.`)}
              target="_blank"
              rel="noopener"
            >
              <Icon name="chat" />
              <span>
                <b>Ask Dr. Yadav about your reports</b>
                Book on WhatsApp
              </span>
            </a>
          </nav>

          <article className="ar-art" id={artId}>
            <details className="ar-tocm" data-tocm={artId}>
              <summary>
                <Icon name="list" />
                <span>
                  On this page <span className="cur"></span>
                </span>
                <i></i>
              </summary>
              <ol>
                {toc.map((x) => (
                  <li key={x.id}>
                    <a href={`#${x.id}`}>{x.label}</a>
                  </li>
                ))}
              </ol>
            </details>

            {lead && (
              <div className="gd-lead">
                <GuideMd source={lead} />
              </div>
            )}

            {flow.map((s) => {
              if (SPECIAL.key.test(s.title)) {
                return (
                  <section key={s.id} id={s.id} data-sec className="ar-key gd-key" data-rv={true}>
                    <h2 className="sr-only">Key points</h2>
                    <span className="k" aria-hidden="true">
                      <Icon name="check" />
                      Key points
                    </span>
                    <GuideMd source={s.body} />
                  </section>
                );
              }
              if (SPECIAL.warn.test(s.title)) {
                return (
                  <section key={s.id} id={s.id} data-sec className="ar-warn">
                    <div className="sh">
                      <span className="ib">
                        <Icon name="alert" />
                      </span>
                      <h2>{inline(s.title, s.id)}</h2>
                    </div>
                    <GuideMd source={s.body} />
                  </section>
                );
              }
              return (
                <section key={s.id} id={s.id} data-sec>
                  <div className="sh">
                    <span className="ib">
                      <Icon name={iconFor(s.title)} />
                    </span>
                    <h2>{inline(s.title, s.id)}</h2>
                  </div>
                  <GuideMd source={s.body} />
                </section>
              );
            })}

            {qa.length > 0 && (
              <section id="faq" data-sec className="ar-faq">
                <div className="sh">
                  <span className="ib">
                    <Icon name="question" />
                  </span>
                  <h2>Frequently asked questions</h2>
                </div>
                <div>
                  {qa.map((f, i) => (
                    <details key={i} open={i === 0}>
                      <summary>
                        <h3>{plain(f.q)}</h3>
                        <i></i>
                      </summary>
                      <div className="a">
                        <GuideMd source={f.a} />
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            )}

            <section id="consult" className="ar-consult">
              <div>
                <div className="sh">
                  <span className="ib">
                    <Icon name="stethoscope" />
                  </span>
                  <h2>Talk to Dr. Anand Yadav</h2>
                </div>
                <p>
                  Dr. Anand Yadav reviews your reports and explains whether medicines, a stent or surgery fits your
                  situation. Consultations are in Hindi and English, and no referral is needed.
                </p>
              </div>
              <div className="acts">
                <a
                  className="btn b-red b-sm"
                  data-cur={true}
                  href={waLink(`Hello, I read "${g.h1}" on your website and would like to book a consultation with Dr. Anand Yadav.`)}
                  target="_blank"
                  rel="noopener"
                >
                  Book on WhatsApp
                  <Arrow />
                </a>
                <a className="btn b-line b-sm" href={TEL_PRIMARY}>
                  Call {phonesDisplay.primary}
                </a>
              </div>
            </section>

            {disc && (
              <section className="ar-disc">
                <h2 className="sr-only">Medical disclaimer</h2>
                <span className="k" aria-hidden="true">
                  <Icon name="info" />
                  Medical disclaimer
                </span>
                <GuideMd source={disc.body} />
              </section>
            )}
          </article>
        </div>
      </div>

      <section className="wrap" data-hdr="l" style={{ paddingTop: "40px" }}>
        <AuthorBox />
        <ReviewerNote reviewed={g.lastReviewed} />
      </section>

      {related.length > 0 && (
        <section className="an-rel" data-hdr="l">
          <div className="wrap">
            <div className="shead" style={{ marginBottom: 0 }}>
              <div>
                <span className="lab">Keep reading</span>
                <h2 style={{ marginTop: "18px" }}>
                  <span className="ln">
                    <span>Related</span>
                  </span>
                  <span className="ln">
                    <span>
                      <em>guides.</em>
                    </span>
                  </span>
                </h2>
              </div>
              <p className="sub" data-rv={true}>
                More in-depth guides on {g.cluster.toLowerCase()} and the topics around it.
              </p>
            </div>
            <div className="an-relg">
              {related.map((r, i) => (
                <GuideCard key={r.slug} g={r} dl={(i % 3) * 0.05} />
              ))}
            </div>
          </div>
        </section>
      )}

      {answers.length > 0 && (
        <section className="an-rel" data-hdr="l">
          <div className="wrap">
            <div className="shead" style={{ marginBottom: 0 }}>
              <div>
                <span className="lab">Short answers</span>
                <h2 style={{ marginTop: "18px" }}>
                  <span className="ln">
                    <span>Patients often</span>
                  </span>
                  <span className="ln">
                    <span>
                      <em>ask us.</em>
                    </span>
                  </span>
                </h2>
              </div>
              <p className="sub" data-rv={true}>
                Quick answers to related questions, each on its own page.
              </p>
            </div>
            <div className="an-relg">
              {answers.map((a, i) => (
                <AnswerCard key={a.slug} a={a} dl={(i % 3) * 0.05} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="wrap" data-hdr="l" id="cta" style={{ paddingTop: "70px", paddingBottom: "30px" }}>
        <div className="cta" data-rv={true}>
          <div className="glow"></div>
          <svg className="e" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0 60h420l14-16 14 16h20l12-50 16 90 12-40h692" fill="none" stroke="#FF9A9B" strokeWidth="2" />
          </svg>
          <span className="lab">Talk it through</span>
          <h2>
            Bring your reports.
            <br />
            <em>Leave with a plan.</em>
          </h2>
          <p>Dr. Yadav reviews your tests and explains every option in plain words, so you and your family can decide calmly.</p>
          <div className="acts">
            <a
              className="btn b-red"
              data-cur={true}
              href={waLink("Hello, I would like to book a consultation with Dr. Anand Yadav.")}
              target="_blank"
              rel="noopener"
            >
              Book a consultation
              <Arrow />
            </a>
            <a className="btn b-line" href={TEL_PRIMARY}>
              Call {phonesDisplay.primary}
            </a>
          </div>
        </div>
        <div className="emc">
          <svg width="20" height="20" viewBox="0 0 24 24" style={{ flex: "none" }}>
            <path d="M12 3l10 18H2z" fill="none" stroke="#D23133" strokeWidth="2" />
            <path d="M12 10v5M12 17.5v.5" stroke="#D23133" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span>
            <b>Medical emergency? Call 108 or 112.</b> Go to the nearest emergency department first.
          </span>
        </div>
      </section>
    </>
  );
}
