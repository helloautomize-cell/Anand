import Link from "next/link";
import { loadContent, contentFileForUrl, loadTreatment } from "@/lib/content";
import { answersForPillar } from "@/lib/answers";
import { lastmod, publishedDate } from "@/lib/lastmod";
import { Md, inline, plain, readMinutes, splitSections } from "@/lib/md";
import { Icon, iconFor } from "@/components/icons";
import { Byline } from "@/components/byline";
import { waLink } from "@/lib/whatsapp";

const SKIP = /^(frequently asked questions|book a consultation|book a follow-up visit)$/i;

/**
 * The doctor-approved long-form guide for a treatment page, shown inside the
 * existing page design: short answer, byline, a sticky "On this page" summary
 * that follows the reader, the sections, patient words, related answers and
 * sources. Rendered on the server so every word is in the HTML.
 */
export function TreatmentGuide({ slug }: { slug: string }) {
  const t = loadTreatment(slug);
  const c = loadContent(contentFileForUrl(t.url));
  const body = c.body;
  const short = (body.match(/\*\*Short answer:\*\*\s*([\s\S]*?)\n\s*\n/) ?? [])[1]?.trim() ?? "";
  const all = splitSections(body);
  const sources = all.find((s) => /^sources$/i.test(s.title));
  const words = all.find((s) => /^words (patients|parents) often use$/i.test(s.title));
  const secs = all.filter((s) => !SKIP.test(s.title) && s !== sources && s !== words);
  const asks = answersForPillar(t.url);
  const reviewed = c.lastReviewed ?? lastmod(t.url);
  const toc = [
    ...secs.map((s) => ({ id: s.id, label: plain(s.title) })),
    ...(words ? [{ id: words.id, label: "Words patients use" }] : []),
    ...(asks.length ? [{ id: "patients-ask", label: "Patients often ask us" }] : []),
    ...(sources ? [{ id: "sources", label: "Sources" }] : []),
  ];
  const artId = `g-${slug}`;
  const sourceItems = (sources?.body ?? "")
    .split("\n")
    .filter((l) => /^\s*-\s+/.test(l))
    .map((l) => l.replace(/^\s*-\s+/, ""));

  return (
    <section id="tt-guide" data-hdr="l" aria-labelledby="tt-guide-h">
      <div className="wrap">
        <div className="shead">
          <div>
            <span className="lab">In depth</span>
            <h2 id="tt-guide-h" style={{ marginTop: "18px" }}>
              <span className="ln">
                <span>The complete</span>
              </span>
              <span className="ln">
                <span>
                  <em>guide.</em>
                </span>
              </span>
            </h2>
          </div>
          <p className="sub" data-rv={true}>
            Everything worth knowing before your consultation, in plain words, written and
            medically reviewed by Dr. Anand Yadav.
          </p>
        </div>

        {short && (
          <div className="ar-qa" data-rv={true}>
            <span className="k">
              <Icon name="info" />
              Short answer
            </span>
            <p>{inline(short, "sa")}</p>
          </div>
        )}

        <Byline
          reviewed={reviewed}
          published={publishedDate(t.url)}
          minutes={readMinutes(body)}
        />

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
              href={waLink(`Hello, I am reading about ${t.name.toLowerCase()} on your website and would like to consult Dr. Anand Yadav.`)}
              target="_blank"
              rel="noopener"
            >
              <Icon name="chat" />
              <span>
                <b>Questions about your reports?</b>
                Send them on WhatsApp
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

            {secs.map((s) => (
              <section key={s.id} id={s.id} data-sec>
                <div className="sh">
                  <span className="ib">
                    <Icon name={iconFor(s.title)} />
                  </span>
                  <h2>{inline(s.title, s.id)}</h2>
                </div>
                <Md source={s.body} />
              </section>
            ))}

            {words && (
              <section id={words.id} data-sec className="ar-words">
                <div className="sh">
                  <span className="ib">
                    <Icon name="globe" />
                  </span>
                  <h2>Words patients use</h2>
                </div>
                <Md source={words.body} />
              </section>
            )}

            {asks.length > 0 && (
              <section id="patients-ask" data-sec className="ar-asks">
                <div className="sh">
                  <span className="ib">
                    <Icon name="question" />
                  </span>
                  <h2>Patients often ask us</h2>
                </div>
                <p>
                  We have answered these questions in detail, each on its own page, reviewed by
                  Dr. Yadav.
                </p>
                <ul className="ar-asklist">
                  {asks.map((a) => (
                    <li key={a.slug}>
                      <Link href={a.url} data-cur={true}>
                        <span className="ib">
                          <Icon name={iconFor(a.h1)} />
                        </span>
                        <span className="q">{a.h1}</span>
                        <Icon name="arrow" className="icn go" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {sources && (
              <section id="sources" data-sec className="ar-src">
                <div className="sh">
                  <span className="ib">
                    <Icon name="book" />
                  </span>
                  <h2>Sources</h2>
                </div>
                <ol className="ar-refs">
                  {sourceItems.map((s, i) => (
                    <li key={i}>{inline(s, `src${i}`)}</li>
                  ))}
                </ol>
              </section>
            )}
          </article>
        </div>
      </div>
    </section>
  );
}

/** FAQ list for a treatment page, from the approved FAQ data (matches the FAQ schema). */
export function FaqList({ slug }: { slug: string }) {
  const t = loadTreatment(slug);
  return (
    <div>
      {t.faqs.map((f, i) => (
        <details key={i} open={i === 0}>
          <summary>
            {f.q}
            <i></i>
          </summary>
          <div className="a">{inline(f.a, `fq${i}`)}</div>
        </details>
      ))}
    </div>
  );
}
