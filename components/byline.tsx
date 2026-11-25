import Link from "next/link";
import { site } from "@/lib/site";
import { waLink } from "@/lib/whatsapp";
import { Icon } from "@/components/icons";
import { fmtDate, REG_LINE } from "@/components/reviewed";

const DOC = site.doctor;
export const DOCTOR_FULL = `${DOC.name}, ${DOC.credentialsShort}`;

/** Top-of-article byline: written by, medically reviewed by, dates, read time. */
export function Byline({
  reviewed,
  published,
  minutes,
}: {
  reviewed: string;
  published?: string;
  minutes?: number;
}) {
  return (
    <div className="ar-by">
      <span className="mono-av" aria-hidden="true">
        AY
      </span>
      <div className="ar-by-t">
        <p className="who">
          <Icon name="pen" />
          <span>
            Written by{" "}
            <Link href="/about/" rel="author">
              {DOC.name}
            </Link>
            , {DOC.role}
          </span>
        </p>
        <p className="meta">
          <span>
            <Icon name="shield" />
            Medically reviewed by {DOC.name}, MCh (CTVS) on{" "}
            <time dateTime={reviewed}>{fmtDate(reviewed)}</time>
          </span>
          {published && (
            <span>
              <Icon name="calendar" />
              Published <time dateTime={published}>{fmtDate(published)}</time>
            </span>
          )}
          <span>
            <Icon name="calendar" />
            Updated <time dateTime={reviewed}>{fmtDate(reviewed)}</time>
          </span>
          {minutes ? (
            <span>
              <Icon name="clock" />
              {minutes} min read
            </span>
          ) : null}
        </p>
      </div>
    </div>
  );
}

/** "About the author" box, as on the Jindal site, without a photograph. */
export function AuthorBox() {
  return (
    <aside className="ar-author" data-rv aria-label="About the author">
      <div className="mono-lg" aria-hidden="true">
        <span>AY</span>
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="48" />
        </svg>
      </div>
      <div>
        <span className="lab">About the author</span>
        <p className="nm">{DOC.name}</p>
        <p className="cr">
          {DOC.credentialsShort} · {DOC.role}
        </p>
        <p className="bio">
          {DOC.name} is a cardiothoracic and vascular surgeon in Bhopal with{" "}
          {DOC.experienceYears} years of experience in heart surgery. He trained at Gandhi
          Medical College, Bhopal, Grant Medical College and JJ Hospital, Mumbai, and SMS
          Medical College, Jaipur (MCh CTVS), with a fellowship in adult cardiac surgery in
          South Australia. He is Associate Professor, Department of General Surgery, LN
          Medical College, Bhopal, a visiting cardiac surgeon at Carewell Hospital and
          Manoria Hospital, and sees patients at {site.brand}, Janki Nagar.
        </p>
        <ul className="chips">
          <li>
            <Icon name="clock" />
            {DOC.experienceYears} years in heart surgery
          </li>
          <li>
            <Icon name="book" />
            MCh (CTVS), FACC
          </li>
          <li>
            <Icon name="globe" />
            Hindi and English
          </li>
          <li>
            <Icon name="shield" />
            {REG_LINE}
          </li>
        </ul>
        <div className="acts">
          <Link className="lk" href="/about/">
            About Dr. Yadav
            <Icon name="arrow" />
          </Link>
          <a
            className="btn b-red b-sm"
            data-cur
            href={waLink("Hello, I would like to book a consultation with Dr. Anand Yadav.")}
            target="_blank"
            rel="noopener"
          >
            Book on WhatsApp
            <span className="ar">
              <svg viewBox="0 0 16 16">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
              <svg viewBox="0 0 16 16">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </aside>
  );
}

/** Reviewer footer with registration number (as on the Jindal site). */
export function ReviewerNote({ reviewed }: { reviewed: string }) {
  return (
    <div className="ar-revnote">
      <Icon name="shield" />
      <p>
        Written and medically reviewed by {DOCTOR_FULL}, {DOC.role}, {site.brand}. {REG_LINE}.
        <span>Last reviewed: {fmtDate(reviewed)}.</span>
        <span>
          This page is general information, not a diagnosis. Please consult a doctor about
          your own condition. In an emergency call 108 or 112.
        </span>
      </p>
    </div>
  );
}
