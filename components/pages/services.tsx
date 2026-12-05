import Link from "next/link";
import { CLINIC_SERVICES } from "@/lib/clinic-services";
import { splitConfirm, type Faq } from "@/lib/content";
import { hoursDisplay, phonesDisplay, site, TEL_PRIMARY } from "@/lib/site";
import { waLink } from "@/lib/whatsapp";
import { ReviewedBy } from "@/components/reviewed";

const CONSULTATION_SERVICE =
  CLINIC_SERVICES.find((service) => service.slug === "consultation") ?? CLINIC_SERVICES[0];

function ConfirmInline({ text }: { text: string }) {
  return (
    <>
      {splitConfirm(text).map((part, i) =>
        typeof part === "string" ? (
          part
        ) : (
          <span key={i} className="chip">
            {part.chip ?? "Confirm"}
          </span>
        )
      )}
    </>
  );
}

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

function IconPaths({ slug }: { slug: string }) {
  switch (slug) {
    case "consultation":
      return (
        <>
          <path d="M4 20c0-3.3 2.4-5.5 5-5.5s5 2.2 5 5.5" />
          <circle cx="9" cy="9" r="3" />
          <path className="r" d="M14 4h6a1.5 1.5 0 0 1 1.5 1.5v3A1.5 1.5 0 0 1 20 10h-3l-2 2v-2h-1" />
        </>
      );
    case "lab":
      return (
        <>
          <path d="M9 3v13a3 3 0 0 0 6 0V3M7.5 3h9" />
          <path className="r" d="M9 11c2-.8 4 .8 6 0" />
        </>
      );
    case "ecg":
      return (
        <>
          <path d="M3 4h18v16H3z" opacity=".35" />
          <path className="r" d="M3 13h4l1.5-2 1.5 2h1l1.5-6 2 10 1.5-4H21" />
        </>
      );
    case "echo":
      return (
        <>
          <path d="M12 20s-7-4.4-7-9.3A3.8 3.8 0 0 1 12 8.5a3.8 3.8 0 0 1 7 2.2C19 15.6 12 20 12 20Z" />
          <path className="r" d="M3.5 6.5a7 7 0 0 1 4-3M2 3.8A10 10 0 0 1 6 1.5" />
        </>
      );
    case "tmt":
      return (
        <>
          <circle cx="13" cy="4" r="1.8" />
          <path d="M12.5 6.5 11 12l3 3v4M11 12l-3 3.5M12 8l3.5 2.5M12 8 8.5 9.5" />
          <path className="r" d="M3 21l18-3" />
        </>
      );
    case "radiology":
      return (
        <>
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <path d="M12 6v12M12 8.5c-2-.3-3.6.4-4.5 1.8M12 8.5c2-.3 3.6.4 4.5 1.8M12 12c-2-.3-3.6.4-4.5 1.8M12 12c2-.3 3.6.4 4.5 1.8" />
          <path className="r" d="M4 15.5h16" />
        </>
      );
    default:
      return (
        <>
          <path d="M5.5 14.5 14.5 5.5a3.5 3.5 0 0 1 5 5l-9 9a3.5 3.5 0 0 1-5-5Z" />
          <path className="r" d="M10 10l5 5" />
        </>
      );
  }
}

function ServiceIcon({ slug, className = "i" }: { slug: string; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <IconPaths slug={slug} />
    </svg>
  );
}

function ServiceArt({ slug }: { slug: string }) {
  if (slug === "consultation")
    return (
      <svg viewBox="0 0 200 160" aria-hidden="true">
        <path pathLength={1} d="M18 126H182" />
        <circle pathLength={1} cx="62" cy="62" r="15" />
        <circle pathLength={1} cx="138" cy="62" r="15" />
        <path pathLength={1} d="M36 126c2-26 15-38 26-38s24 12 26 38M112 126c2-26 15-38 26-38s24 12 26 38" />
        <path pathLength={1} className="r" d="M86 22h28a7 7 0 0 1 7 7v13a7 7 0 0 1-7 7h-14l-9 8v-8h-5a7 7 0 0 1-7-7V29a7 7 0 0 1 7-7Z" />
        <path pathLength={1} className="r dots" d="M92 35.5h.5M100 35.5h.5M108 35.5h.5" />
      </svg>
    );
  if (slug === "lab")
    return (
      <svg viewBox="0 0 200 160" aria-hidden="true">
        <path pathLength={1} d="M76 18v94a24 24 0 0 0 48 0V18M66 18h68" />
        <path pathLength={1} d="M146 52v62a11 11 0 0 0 22 0V52M140 52h34" />
        <path pathLength={1} className="r" d="M76 78c16-7 32 7 48 0" />
        <path pathLength={1} className="r" d="M146 92c7-3 15 3 22 0" />
        <circle pathLength={1} className="r bub b1" cx="98" cy="108" r="4" />
        <circle pathLength={1} className="r bub b2" cx="90" cy="120" r="3" />
        <circle pathLength={1} className="r bub b3" cx="108" cy="96" r="2.5" />
      </svg>
    );
  if (slug === "ecg")
    return (
      <svg viewBox="0 0 200 160" aria-hidden="true">
        <path pathLength={1} d="M12 30H188M12 60H188M12 90H188M12 120H188" opacity=".18" />
        <path pathLength={1} d="M40 18V140M80 18V140M120 18V140M160 18V140" opacity=".18" />
        <path pathLength={1} className="r wave" d="M8 92H52l9-11 9 11h12l9-56 11 98 8-31h17l12-15 12 15H192" />
      </svg>
    );
  if (slug === "echo")
    return (
      <svg viewBox="0 0 200 160" aria-hidden="true">
        <path pathLength={1} d="M100 138C40 98 28 58 58 42c20-10 36 4 42 18 6-14 22-28 42-18 30 16 18 56-42 96Z" />
        <path pathLength={1} d="M100 62v44M84 84l16 8 16-8" opacity=".55" />
        <path pathLength={1} d="M22 22l26 19-11 15-26-19Z" />
        <path pathLength={1} className="r arc a1" d="M50 50a26 26 0 0 1 16 18" />
        <path pathLength={1} className="r arc a2" d="M44 40a40 40 0 0 1 30 30" />
        <path pathLength={1} className="r arc a3" d="M38 30a54 54 0 0 1 44 42" />
      </svg>
    );
  if (slug === "tmt")
    return (
      <svg viewBox="0 0 200 160" aria-hidden="true">
        <path pathLength={1} d="M24 132 172 112M172 112l8-52h14" />
        <circle pathLength={1} cx="102" cy="34" r="10" />
        <path pathLength={1} d="M101 45 96 82M96 82l-16 30M96 82l15 24M99 56l-17 14M99 56l17 10" />
        <path pathLength={1} className="r" d="M14 152l40-5 40-10 40-14 52-22" />
      </svg>
    );
  if (slug === "radiology")
    return (
      <svg viewBox="0 0 200 160" aria-hidden="true">
        <rect pathLength={1} x="34" y="16" width="132" height="128" rx="10" />
        <path pathLength={1} d="M100 30v100" />
        <path pathLength={1} d="M100 48c-20-3-36 4-44 15M100 48c20-3 36 4 44 15M100 66c-20-3-36 4-44 15M100 66c20-3 36 4 44 15M100 84c-20-3-36 4-44 15M100 84c20-3 36 4 44 15" />
        <path pathLength={1} className="r scan" d="M38 60H162" />
      </svg>
    );
  return (
    <svg viewBox="0 0 200 160" aria-hidden="true">
      <path pathLength={1} d="M56 112l42-42a20 20 0 0 1 28 28l-42 42a20 20 0 0 1-28-28Z" />
      <path pathLength={1} className="r" d="M77 91l28 28" />
      <rect pathLength={1} x="128" y="22" width="56" height="52" rx="6" />
      <circle pathLength={1} cx="143" cy="38" r="6" />
      <circle pathLength={1} cx="169" cy="38" r="6" />
      <circle pathLength={1} cx="143" cy="58" r="6" />
      <circle pathLength={1} className="r" cx="169" cy="58" r="6" />
      <path pathLength={1} className="r" d="M40 22v24M28 34h24" />
    </svg>
  );
}

const ROOMS = [
  { slug: "consultation", label: "Consultation", x: 75, y: 183, w: 182, h: 110, ix: 149, iy: 208, tx: 166, ty: 264, d: "1.50s" },
  { slug: "lab", label: "Lab", x: 263, y: 183, w: 182, h: 110, ix: 337, iy: 208, tx: 354, ty: 264, d: "1.62s" },
  { slug: "ecg", label: "ECG", x: 75, y: 299, w: 119, h: 108, ix: 117.5, iy: 323, tx: 134.5, ty: 379, d: "1.74s" },
  { slug: "echo", label: "Echo", x: 200, y: 299, w: 120, h: 108, ix: 243, iy: 323, tx: 260, ty: 379, d: "1.86s" },
  { slug: "tmt", label: "TMT", x: 326, y: 299, w: 119, h: 108, ix: 368.5, iy: 323, tx: 385.5, ty: 379, d: "1.98s" },
  { slug: "radiology", label: "Radiology", x: 75, y: 413, w: 182, h: 94, ix: 149, iy: 430, tx: 166, ty: 486, d: "2.10s" },
  { slug: "pharmacy", label: "Pharmacy", x: 263, y: 413, w: 182, h: 94, ix: 337, iy: 430, tx: 354, ty: 486, d: "2.22s" },
];

function RoofPanel() {
  return (
    <div
      className="sv-roof sv-fade"
      style={{ "--d": ".15s" }}
      role="group"
      aria-label="Clinic as one building with seven service rooms"
    >
      <svg viewBox="0 0 520 560">
        <path className="ln2" pathLength={1} d="M34 205 260 48l226 157" style={{ "--d": ".3s" }} />
        <path className="ln2" pathLength={1} d="M72 180v330h376V180" style={{ "--d": ".6s" }} />
        <path className="ln2" pathLength={1} d="M72 296h376M72 410h376" style={{ "--d": "1s" }} />
        <path className="ln2" pathLength={1} d="M260 180v116M197 296v114M323 296v114M260 410v100" style={{ "--d": "1.2s" }} />
        <path className="hrt" d="M260 126s-17-10.5-17-22.3a9.2 9.2 0 0 1 17-4.9 9.2 9.2 0 0 1 17 4.9C277 115.5 260 126 260 126Z" />
        {ROOMS.map((room) => (
          <g
            key={room.slug}
            className="sv-room"
            data-k={room.slug}
            tabIndex={0}
            role="button"
            aria-label={room.label}
          >
            <rect x={room.x} y={room.y} width={room.w} height={room.h} rx="6" />
            <g className="rg" style={{ "--d": room.d }}>
              <g className="ri" transform={`translate(${room.ix} ${room.iy}) scale(1.42)`}>
                <IconPaths slug={room.slug} />
              </g>
              <text x={room.tx} y={room.ty}>
                {room.label}
              </text>
            </g>
          </g>
        ))}
      </svg>
      <div className="sv-gl g1">
        <div>
          <small>
            <i className="dot" id="svDot"></i>
            <span id="svOpen">{hoursDisplay}</span>
          </small>
          <b id="svHours">{hoursDisplay}, walk-ins welcome</b>
        </div>
      </div>
      <div className="sv-gl g2">
        <div>
          <small>One address</small>
          <b>{`${site.address.line1}, ${site.address.line2}`}</b>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="sv-hero" id="sv-hero" data-hdr="l">
      <div className="wrap sv-hg">
        <div>
          <div className="sv-crumb sv-fade">
            <Link href="/">Home</Link>
            <i></i>
            <span>Services</span>
          </div>
          <h1 className="sv-fade" style={{ "--d": ".1s" }}>
            Every test,
            <br />
            <em>one roof.</em>
          </h1>
          <p className="lead sv-fade" style={{ "--d": ".3s" }}>
            Consultation, lab, ECG, echo, TMT, radiology and pharmacy, all at Anand
            Heart Center, {site.address.line2}, {site.address.city}. Fewer trips
            across {site.address.city}, and clearer answers in fewer visits.
          </p>
          <div className="sv-pills sv-fade" style={{ "--d": ".42s" }}>
            {CLINIC_SERVICES.map((service) => (
              <a key={service.slug} href={`#${service.slug}`} data-go={service.slug}>
                <ServiceIcon slug={service.slug} />
                {service.shortLabel}
              </a>
            ))}
          </div>
          <div className="sv-acts sv-fade" style={{ "--d": ".55s" }}>
            <a
              className="btn b-red"
              data-cur={true}
              href={waLink(CONSULTATION_SERVICE.whatsapp)}
              target="_blank"
              rel="noopener"
            >
              Book a consultation
              <Arrow />
            </a>
            <a className="btn b-line" href="#sv-time">
              Why one roof
            </a>
          </div>
        </div>
        <RoofPanel />
      </div>
    </section>
  );
}

function Marquee() {
  const items = [...CLINIC_SERVICES, ...CLINIC_SERVICES];
  return (
    <div className="sv-mq" aria-hidden="true">
      <div className="tr">
        {items.map((service, i) => (
          <span key={`${service.slug}-${i}`}>
            {i % 2 === 0 ? <em>{service.shortLabel}</em> : service.shortLabel}
          </span>
        ))}
      </div>
    </div>
  );
}

function Clock() {
  return (
    <div className="sv-clock" data-io={true}>
      <svg viewBox="0 0 400 400" aria-hidden="true">
        <circle className="face" cx="200" cy="200" r="170" />
        {Array.from({ length: 12 }, (_, i) => (
          <line
            key={i}
            className="tk"
            x1="200"
            y1="38"
            x2="200"
            y2={i % 3 === 0 ? "50" : "44"}
            transform={`rotate(${i * 30} 200 200)`}
          />
        ))}
        <circle className="arc" pathLength={1} cx="200" cy="200" r="186" transform="rotate(-90 200 200)" />
        <line className="hand h" x1="200" y1="200" x2="200" y2="110" />
        <line className="hand m" x1="200" y1="200" x2="200" y2="62" />
        <circle className="ctr" cx="200" cy="200" r="7" />
      </svg>
    </div>
  );
}

function TimeSection() {
  return (
    <section id="sv-time" className="dark" data-hdr="d">
      <div className="wrap">
        <div className="sv-tg">
          <div>
            <span className="lab">Our promise</span>
            <h2>
              <span className="ln"><span>We value our</span></span>
              <span className="ln"><span>patients' <em>time</em></span></span>
              <span className="ln"><span>the most.</span></span>
            </h2>
            <p className="sub">
              Heart care often means a consultation, then tests, then a second visit to
              read them. We put it all in one place so your day is not spent travelling
              between labs.
            </p>
            <div className="sv-tp" data-rv={true}>
              <div>
                <svg viewBox="0 0 24 24"><path d="M3 11 12 4l9 7M5 10v10h14V10" /><path d="M10 20v-5h4v5" /></svg>
                <span><b>Tests in the same building</b><p>ECG, echo, TMT, lab and imaging, without going across town.</p></span>
              </div>
              <div>
                <svg viewBox="0 0 24 24"><path d="M7 3h10v18H7z" /><path d="M10 8h4M10 12h4M10 16h2" /></svg>
                <span><b>Reports read with you</b><p>Where results are ready, Dr. Yadav goes through them on the same visit.</p></span>
              </div>
              <div>
                <svg viewBox="0 0 24 24"><path d="M5.5 14.5 14.5 5.5a3.5 3.5 0 0 1 5 5l-9 9a3.5 3.5 0 0 1-5-5Z" /><path d="M10 10l5 5" /></svg>
                <span><b>Medicines before you leave</b><p>Collect and understand your prescription at the clinic pharmacy.</p></span>
              </div>
            </div>
          </div>
          <Clock />
        </div>
        <div className="sv-stats" data-rv={true}>
          <div><b><span data-to={CLINIC_SERVICES.length}>{CLINIC_SERVICES.length}</span></b><span>services at the clinic</span></div>
          <div><b><span data-to="1">1</span></b><span>address for tests and medicines</span></div>
          <div><b><span data-to={site.hours[0].days.length}>{site.hours[0].days.length}</span></b><span>clinic days each week</span></div>
        </div>
      </div>
    </section>
  );
}

function Explorer() {
  return (
    <section id="sv-list" data-hdr="l">
      <div className="wrap">
        <div className="sv-eh">
          <div>
            <span className="lab">Services</span>
            <h2>
              <span className="ln"><span>What each one</span></span>
              <span className="ln"><span><em>means for you.</em></span></span>
            </h2>
          </div>
          <p className="sub">
            Pick a service to see what it is, who needs it, how to prepare and how
            long it takes. Book any of them on WhatsApp.
          </p>
        </div>
        <div className="sv-ex">
          <div className="sv-ls" role="tablist" aria-label="Services">
            {CLINIC_SERVICES.map((service, index) => {
              const selected = index === 0;
              return (
                <button
                  key={service.slug}
                  className={`sv-li${selected ? " on" : ""}`}
                  id={`sv-tab-${service.slug}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={service.slug}
                  tabIndex={selected ? 0 : -1}
                  data-k={service.slug}
                >
                  <span className="ic"><ServiceIcon slug={service.slug} /></span>
                  <span><b>{service.shortLabel}</b><small>{service.listNote}</small></span>
                  <span className="ar2">&rarr;</span>
                </button>
              );
            })}
          </div>
          <div>
            {CLINIC_SERVICES.map((service, index) => {
              const selected = index === 0;
              const action = service.slug === "pharmacy" ? "Book on WhatsApp" : `Book ${service.shortLabel}`;
              return (
                <article
                  key={service.slug}
                  className={`sv-pn${selected ? " on" : ""}`}
                  id={service.slug}
                  role="tabpanel"
                  aria-labelledby={`sv-tab-${service.slug}`}
                  aria-hidden={!selected}
                >
                  <div className="sv-pt">
                    <div>
                      <span className="k">{service.shortLabel}</span>
                      <h3>{service.slug === "consultation" ? "Consultation with Dr. Yadav" : service.name === "ECG" ? "ECG (electrocardiogram)" : service.name === "Echo" ? "Echo (echocardiography)" : service.name === "TMT" ? "TMT (treadmill test)" : service.name === "Radiology" ? "Radiology and imaging" : service.name === "Lab and blood tests" ? "Lab tests" : service.name}</h3>
                      <p>{service.tagline}</p>
                    </div>
                    <div className="sv-art"><ServiceArt slug={service.slug} /></div>
                  </div>
                  <div className="sv-fx">
                    <div className="wide">
                      <h4>What it is</h4>
                      <p><ConfirmInline text={service.what} /></p>
                    </div>
                    <div>
                      <h4>Who it is for</h4>
                      <p><ConfirmInline text={service.who} /></p>
                    </div>
                    <div>
                      <h4>How to prepare</h4>
                      <p><ConfirmInline text={service.prep} /></p>
                    </div>
                    <div>
                      <h4>How long</h4>
                      <p><ConfirmInline text={service.time} /></p>
                    </div>
                  </div>
                  <div className="sv-pa">
                    <a className="btn b-red" data-cur={true} href={waLink(service.whatsapp)} target="_blank" rel="noopener">
                      {action}
                      <Arrow />
                    </a>
                    <span className="rl">Related: <Link href={service.related.href}>{service.related.label}</Link></span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function PathSection() {
  const steps: [string, string, string, string][] = [
    ["consultation", "Meet Dr. Yadav", "Your story, your old reports and an examination.", "Consultation"],
    ["ecg", "Tests on site", "Only the tests you need, done in the same building.", "Lab, ECG, Echo, TMT, Radiology"],
    ["echo", "Review together", "Results explained in plain words, with a clear plan.", "Same visit, where ready"],
    ["pharmacy", "Medicines", "Collect your prescription and know how to take it.", "Pharmacy"],
  ];
  return (
    <section id="sv-path" data-hdr="l">
      <div className="wrap">
        <div className="sv-ph">
          <span className="lab">One visit</span>
          <h2>
            <span className="ln"><span>Start to finish,</span></span>
            <span className="ln"><span><em>in one place.</em></span></span>
          </h2>
          <p className="sub">A typical visit, from the first conversation to the medicines in your hand.</p>
        </div>
        <div className="sv-track" id="svTrack">
          <i className="bar"></i>
          {steps.map(([slug, title, copy, tag]) => (
            <div className="sv-st" key={title}>
              <div className="n">
                {slug === "echo" ? (
                  <svg viewBox="0 0 24 24"><path d="M7 3h10v18H7z" /><path className="r" d="M10 8h4M10 12h4M10 16h2" /></svg>
                ) : (
                  <ServiceIcon slug={slug} />
                )}
              </div>
              <div><h3>{title}</h3><p>{copy}</p><span className="tg">{tag}</span></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqSection({ faqs }: { faqs: Faq[] }) {
  return (
    <section id="faq" className="sec" data-hdr="l" style={{ paddingTop: 0 }}>
      <div className="wrap fgrid">
        <div className="side">
          <span className="lab">Questions</span>
          <h2 style={{ marginTop: "18px" }}>
            <span className="ln"><span>About tests</span></span>
            <span className="ln"><span><em>and services.</em></span></span>
          </h2>
          <p>Anything else? Call or WhatsApp {phonesDisplay.primary} during clinic hours.</p>
        </div>
        <div>
          {faqs.map((faq, index) => (
            <details key={faq.q} open={index === 0}>
              <summary>{faq.q}<i></i></summary>
              <div className="a"><ConfirmInline text={faq.a} /></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function BookingCta() {
  return (
    <section className="wrap" data-hdr="l" id="cta">
      <div className="cta" data-rv={true}>
        <div className="glow"></div>
        <svg className="e" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0 60h420l14-16 14 16h20l12-50 16 90 12-40h692" fill="none" stroke="#FF9A9B" strokeWidth="2" />
        </svg>
        <span className="lab">Save a trip</span>
        <h2>Book a test or<br /><em>a consultation.</em></h2>
        <p>WhatsApp us what you need, a consultation, a test or both, and we will plan it into one visit.</p>
        <div className="acts">
          <a className="btn b-red" data-cur={true} href={waLink(CONSULTATION_SERVICE.whatsapp)} target="_blank" rel="noopener">
            Book a consultation
            <Arrow />
          </a>
          <a className="btn b-line" href={TEL_PRIMARY}>Call {phonesDisplay.primary}</a>
        </div>
      </div>
      <div className="emc">
        <svg width="20" height="20" viewBox="0 0 24 24" style={{ flex: "none" }}>
          <path d="M12 3l10 18H2z" fill="none" stroke="#D23133" strokeWidth="2" />
          <path d="M12 10v5M12 17.5v.5" stroke="#D23133" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span><b>{site.emergency}</b> Go to the nearest emergency department first.</span>
      </div>
    </section>
  );
}

export function ServicesPage({ faqs }: { faqs: Faq[] }) {
  return (
    <>
      <Hero />
      <Marquee />
      <TimeSection />
      <Explorer />
      <PathSection />
      <FaqSection faqs={faqs} />
      <BookingCta />
      <ReviewedBy url="/services/" />
    </>
  );
}
