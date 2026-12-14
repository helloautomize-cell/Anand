import Link from "next/link";
import type { Guide } from "@/lib/guides";
import { plain, readMinutes } from "@/lib/md";
import { Icon } from "@/components/icons";
import { fmtDate } from "@/components/reviewed";

/** Card for one guide: an icon in place of a picture, as on the answers pages. */
export function GuideCard({ g, dl = 0 }: { g: Guide; dl?: number }) {
  const pillar = g.role === "pillar";
  return (
    <Link
      href={g.url}
      className={pillar ? "an-card gd-pillar" : "an-card"}
      data-rv={true}
      data-cur={true}
      style={{ "--d": `${dl}s` }}
    >
      <div className="top">
        <span className="ib">
          <Icon name={g.icon} />
        </span>
        {pillar ? (
          <span className="gd-badge">Complete guide</span>
        ) : (
          <small>{g.category}</small>
        )}
      </div>
      <h3>{g.h1}</h3>
      <p>{plain(g.excerpt)}</p>
      <div className="gd-meta">
        <span>
          <Icon name="clock" />
          {readMinutes(g.body)} min read
        </span>
        <span>
          <Icon name="calendar" />
          {fmtDate(g.published)}
        </span>
      </div>
      <span className="more">
        Read the guide
        <Icon name="arrow" />
      </span>
    </Link>
  );
}
