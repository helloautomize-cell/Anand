import Link from "next/link";
import type { Answer } from "@/lib/answers";
import { loadAnswer, CLUSTERS } from "@/lib/answers";
import { loadTreatments } from "@/lib/content";
import { Md, inline, parseQa, plain, readMinutes, slugify, splitSections } from "@/lib/md";
import { Icon, iconFor, CLUSTER_ICON } from "@/components/icons";
import { AuthorBox, Byline, ReviewerNote } from "@/components/byline";
import { fmtDate } from "@/components/reviewed";
import { waLink } from "@/lib/whatsapp";
import { phonesDisplay, TEL_PRIMARY } from "@/lib/site";

const SPECIAL = {
  quick: /^quick answer$/i,
  key: /^key points$/i,
  case: /^from the clinic/i,
  warn: /^when to see a doctor$/i,
  note: /^doctor's note$/i,
  faq: /^frequently asked questions$/i,
  consult: /^consult dr\.? anand yadav$/i,
  refs: /^references$/i,
  disc: /^medical disclaimer$/i,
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

function label(t: string): string {
  if (SPECIAL.case.test(t)) return "A case from the clinic";
  if (SPECIAL.warn.test(t)) return "When to see a doctor";
  if (SPECIAL.note.test(t)) return "Doctor's note";
  return plain(t);
}

export function excerpt(a: Answer, n = 150): string {
  const q = splitSections(a.body).find((s) => SPECIAL.quick.test(s.title));
  const t = plain(q?.body ?? a.description).replace(/\s+/g, " ");
  if (t.length <= n) return t;
  return t.slice(0, t.lastIndexOf(" ", n)).replace(/[,;:]$/, "") + "…";
}

export function AnswerCard({ a, dl = 0 }: { a: Answer; dl?: number }) {
  return (
    <Link href={a.url} className="an-card" data-rv={true} data-cur={true} style={{ "--d": `${dl}s` }}>
      <div className="top">
        <span className="ib">
          <Icon name={iconFor(a.h1)} />
        </span>
        <small>{a.category}</small>
      </div>
      <h3>{a.h1}</h3>
      <p>{excerpt(a, 130)}</p>
      <span className="more">
        Read the answer
        <Icon name="arrow" />
      </span>
    </Link>
  );
}

export function AnswerPage({ a }: { a: Answer }) {
  const secs = splitSections(a.body);
  const get = (re: RegExp) => secs.find((s) => re.test(s.title));
  const quick = get(SPECIAL.quick);
  const key = get(SPECIAL.key);
  const faq = get(SPECIAL.faq);
  const consult = get(SPECIAL.consult);
  const refs = get(SPECIAL.refs);
  const disc = get(SPECIAL.disc);
  const main = secs.filter(
    (s) => ![SPECIAL.quick, SPECIAL.key, SPECIAL.faq, SPECIAL.consult, SPECIAL.refs, SPECIAL.disc].some((re) => re.test(s.title))
  );
  const qa = faq ? parseQa(faq.body) : [];
  const treatment = loadTreatments().find((t) => t.url === a.pillar);
  const clusterIcon = CLUSTER_ICON[a.category] ?? "heart";
  const related = a.related.map((s) => loadAnswer(s)).filter((x): x is Answer => Boolean(x)).slice(0, 6);
  const minutes = readMinutes(a.body);
  const toc = [
    ...main.map((s) => ({ id: s.id, label: label(s.title) })),
    ...(qa.length ? [{ id: "faq", label: "Frequently asked questions" }] : []),
    ...(refs ? [{ id: "references", label: "References" }] : []),
  ];
  const artId = `a-${a.slug}`;
  const refItems = (refs?.body ?? "")
    .split("\n")
    .filter((l) => /^\s*\d+[.)]\s+/.test(l))
    .map((l) => l.replace(/^\s*\d+[.)]\s+/, ""));

  return (
    <>
      <section className="an-hero" id="an-hero" data-hdr="l">
        <div className="wrap an-hg">
          <div>
            <div className="tt-crumb an-fade lg-crumb">
              <Link href="/">Home</Link>
              <i></i>
              <Link href="/answers/">Patient answers</Link>
              <i></i>
              <span>{a.category}</span>
            </div>
            <h1 className="an-fade" style={{ "--d": ".1s" }}>
              {a.h1}
            </h1>
            <p className="lead an-fade" style={{ "--d": ".25s" }}>
              {a.description}
            </p>
            <div className="an-chips an-fade" style={{ "--d": ".4s" }}>
              <Link className="an-chip" href={`/answers/#${slugify(a.category)}`}>
                <Icon name={clusterIcon} />
                {a.category}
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
              <Icon name={clusterIcon} />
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
                {fmtDate(a.lastReviewed)}
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap an-wrap">
        {quick && (
          <div className="ar-qa" data-rv={true}>
            <span className="k">
              <Icon name="info" />
              Quick answer
            </span>
            <p>{inline(quick.body.replace(/\s*\n\s*/g, " "), "qa")}</p>
          </div>
        )}

        <Byline reviewed={a.lastReviewed} published={a.published} minutes={minutes} />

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
              href={waLink(`Hello, I read "${a.h1}" on your website and would like to consult Dr. Anand Yadav.`)}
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

            {key && (
              <div className="ar-key" data-rv={true}>
                <span className="k">
                  <Icon name="check" />
                  Key points
                </span>
                <Md source={key.body} />
              </div>
            )}

            {main.map((s) => {
              if (SPECIAL.case.test(s.title)) {
                const m = s.body.match(/\s*(Details changed[^.]*\.?)\s*$/);
                const text = m ? s.body.slice(0, m.index) : s.body;
                return (
                  <section key={s.id} id={s.id} data-sec className="ar-case">
                    <div className="sh">
                      <span className="ib">
                        <Icon name="clipboard" />
                      </span>
                      <h2>From the clinic: a case example</h2>
                    </div>
                    <Md source={text} />
                    {m && <p className="priv">{m[1]}</p>}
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
                      <h2>When to see a doctor</h2>
                    </div>
                    <Md source={s.body} />
                    <p className="em">Medical emergency? Call 108 or 112 and go to the nearest emergency department.</p>
                  </section>
                );
              }
              if (SPECIAL.note.test(s.title)) {
                return (
                  <section key={s.id} id={s.id} data-sec className="ar-note">
                    <span className="k">
                      <Icon name="quote" />
                      Doctor&apos;s note
                    </span>
                    <h2 className="sr-only">Doctor&apos;s note</h2>
                    <blockquote>
                      <Md source={s.body} />
                    </blockquote>
                    <div className="sig">
                      <span className="mono-av" aria-hidden="true">
                        AY
                      </span>
                      <span>
                        <b>Dr. Anand Yadav</b>
                        Cardiothoracic and vascular surgeon, MCh (CTVS)
                      </span>
                    </div>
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
                  <Md source={s.body} />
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
                        {plain(f.q)}
                        <i></i>
                      </summary>
                      <div className="a">
                        <Md source={f.a} />
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {consult && (
              <section id="consult" className="ar-consult">
                <div>
                  <div className="sh">
                    <span className="ib">
                      <Icon name="stethoscope" />
                    </span>
                    <h2>Consult Dr. Anand Yadav</h2>
                  </div>
                  <Md source={consult.body.replace(/\s*\[Book a consultation on WhatsApp\]\([^)]*\)\.?/, "")} />
                </div>
                <div className="acts">
                  <a
                    className="btn b-red b-sm"
                    data-cur={true}
                    href={waLink(`Hello, I read "${a.h1}" on your website and would like to book a consultation with Dr. Anand Yadav.`)}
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
            )}

            {refItems.length > 0 && (
              <section id="references" data-sec className="ar-src">
                <div className="sh">
                  <span className="ib">
                    <Icon name="book" />
                  </span>
                  <h2>References</h2>
                </div>
                <ol className="ar-refs">
                  {refItems.map((r, i) => (
                    <li key={i}>{inline(r, `rf${i}`)}</li>
                  ))}
                </ol>
              </section>
            )}

            {disc && (
              <section className="ar-disc">
                <span className="k">
                  <Icon name="info" />
                  Medical disclaimer
                </span>
                <Md source={disc.body} />
              </section>
            )}
          </article>
        </div>
      </div>

      <section className="wrap" data-hdr="l" style={{ paddingTop: "40px" }}>
        <AuthorBox />
        <ReviewerNote reviewed={a.lastReviewed} />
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
                      <em>answers.</em>
                    </span>
                  </span>
                </h2>
              </div>
              <p className="sub" data-rv={true}>
                More questions families ask us about {a.category.toLowerCase()}, each answered
                on its own page.
              </p>
            </div>
            <div className="an-relg">
              {related.map((r, i) => (
                <AnswerCard key={r.slug} a={r} dl={i * 0.05} />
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

export { CLUSTERS };
