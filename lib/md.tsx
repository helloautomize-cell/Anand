import type { ReactNode } from "react";

/**
 * Small Markdown renderer for the doctor-approved guide and answer content.
 * Supports what that content uses: ## / ### headings, paragraphs, bullet and
 * numbered lists, pipe tables, **bold**, *italic*, [links](url) and bare URLs.
 * Server-only (no hooks), so the text is in the HTML for crawlers.
 */

const SERVICE_MAP: Record<string, string> = {
  "/services/coronary-bypass-surgery": "/treatments/bypass-surgery/",
  "/services/angioplasty-stents": "/treatments/angioplasty/",
  "/services/heart-valve-surgery": "/treatments/valve-surgery/",
  "/services/childrens-heart-surgery": "/treatments/childrens-heart-surgery/",
  "/services/minimally-invasive-surgery": "/treatments/minimally-invasive-surgery/",
  "/services/vascular-surgery": "/treatments/vascular-surgery/",
  "/services/lung-chest-surgery": "/treatments/lung-and-chest-surgery/",
  "/services/second-opinion": "/treatments/check-ups-second-opinion/",
  "/services/follow-up-care": "/treatments/follow-up-care/",
};

/** Normalise an internal href to the site's real routes (trailing slash). */
export function siteHref(href: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(href)) return href;
  const [p, hash] = href.split("#");
  const path = p.replace(/\/+$/, "");
  if (SERVICE_MAP[path]) return SERVICE_MAP[path] + (hash ? `#${hash}` : "");
  const out = path === "" ? "/" : `${path}/`;
  return out + (hash ? `#${hash}` : "");
}

export function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

// ── inline ────────────────────────────────────────────────────────────────────

const INLINE =
  /(\[([^\]]+)\]\(([^)\s]+)\))|(\*\*([^*]+)\*\*)|(\*([^*\s][^*]*?)\*)|(https?:\/\/[^\s)]+[^\s).,;:])/g;

export function inline(text: string, keyBase = "i"): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let k = 0;
  for (const m of text.matchAll(INLINE)) {
    const idx = m.index ?? 0;
    if (idx > last) out.push(text.slice(last, idx));
    const key = `${keyBase}-${k++}`;
    if (m[1]) {
      const href = siteHref(m[3]);
      const ext = /^https?:/.test(href);
      out.push(
        <a
          key={key}
          href={href}
          {...(ext ? { target: "_blank", rel: "noopener" } : {})}
        >
          {inline(m[2], key)}
        </a>
      );
    } else if (m[4]) {
      out.push(<strong key={key}>{inline(m[5], key)}</strong>);
    } else if (m[6]) {
      out.push(<em key={key}>{m[7]}</em>);
    } else if (m[8]) {
      out.push(
        <a key={key} href={m[8]} target="_blank" rel="noopener" className="url">
          {m[8].replace(/^https?:\/\/(www\.)?/, "")}
        </a>
      );
    }
    last = idx + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** Plain text of inline markdown (for TOC labels, schema, meta). */
export function plain(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .trim();
}

// ── blocks ────────────────────────────────────────────────────────────────────

type Block =
  | { t: "h2" | "h3"; text: string }
  | { t: "p"; text: string }
  | { t: "ul" | "ol"; items: string[] }
  | { t: "table"; head: string[]; rows: string[][] };

export function parseBlocks(md: string): Block[] {
  const lines = md.replace(/\r/g, "").split("\n");
  const blocks: Block[] = [];
  let i = 0;
  const cells = (l: string) =>
    l
      .trim()
      .replace(/^\||\|$/g, "")
      .split("|")
      .map((c) => c.trim());
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) {
      i++;
      continue;
    }
    let m: RegExpMatchArray | null;
    if ((m = l.match(/^(#{2,4})\s+(.+)$/))) {
      blocks.push({ t: m[1].length === 2 ? "h2" : "h3", text: m[2].trim() });
      i++;
    } else if (/^\s*\|/.test(l) && i + 1 < lines.length && /^\s*\|?\s*:?-{2,}/.test(lines[i + 1])) {
      const head = cells(l);
      const rows: string[][] = [];
      i += 2;
      while (i < lines.length && /^\s*\|/.test(lines[i])) rows.push(cells(lines[i++]));
      blocks.push({ t: "table", head, rows });
    } else if (/^\s*[-*]\s+/.test(l)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        let item = lines[i++].replace(/^\s*[-*]\s+/, "");
        while (i < lines.length && /^\s{2,}\S/.test(lines[i]) && !/^\s*[-*]\s+/.test(lines[i]))
          item += " " + lines[i++].trim();
        items.push(item);
      }
      blocks.push({ t: "ul", items });
    } else if (/^\s*\d+[.)]\s+/.test(l)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i]))
        items.push(lines[i++].replace(/^\s*\d+[.)]\s+/, ""));
      blocks.push({ t: "ol", items });
    } else {
      let text = l.trim();
      i++;
      while (
        i < lines.length &&
        lines[i].trim() &&
        !/^(#{2,4}\s|\s*[-*]\s+|\s*\d+[.)]\s+|\s*\|)/.test(lines[i])
      )
        text += " " + lines[i++].trim();
      blocks.push({ t: "p", text });
    }
  }
  return blocks;
}

export function Md({ source, idPrefix = "" }: { source: string; idPrefix?: string }) {
  const blocks = parseBlocks(source);
  return (
    <>
      {blocks.map((b, bi) => {
        const key = `b${bi}`;
        switch (b.t) {
          case "h2":
            return (
              <h3 key={key} id={idPrefix + slugify(plain(b.text))} className="md-h">
                {inline(b.text, key)}
              </h3>
            );
          case "h3":
            return (
              <h4 key={key} id={idPrefix + slugify(plain(b.text))} className="md-h4">
                {inline(b.text, key)}
              </h4>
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

// ── sections ──────────────────────────────────────────────────────────────────

export type Section = { title: string; id: string; body: string };

/** Split a body on "## " headings. Text before the first heading is dropped. */
export function splitSections(md: string): Section[] {
  const out: Section[] = [];
  const re = /^##\s+(.+)$/gm;
  const heads = [...md.matchAll(re)];
  heads.forEach((h, i) => {
    const start = (h.index ?? 0) + h[0].length;
    const end = i + 1 < heads.length ? heads[i + 1].index : md.length;
    const title = h[1].trim();
    out.push({ title, id: slugify(plain(title)), body: md.slice(start, end).trim() });
  });
  return out;
}

/** "### Question\n\nAnswer" pairs (FAQ sections). */
export function parseQa(md: string): { q: string; a: string }[] {
  const out: { q: string; a: string }[] = [];
  const heads = [...md.matchAll(/^###\s+(.+)$/gm)];
  heads.forEach((h, i) => {
    const start = (h.index ?? 0) + h[0].length;
    const end = i + 1 < heads.length ? heads[i + 1].index : md.length;
    out.push({ q: h[1].trim(), a: md.slice(start, end).trim() });
  });
  return out;
}

/** "**Question**\nAnswer" pairs (guide FAQ format). */
export function parseBoldQa(md: string): { q: string; a: string }[] {
  const out: { q: string; a: string }[] = [];
  const re = /^\*\*(.+?)\*\*\s*\n([\s\S]*?)(?=\n\s*\n\*\*|\s*$)/gm;
  for (const m of md.matchAll(re)) out.push({ q: m[1].trim(), a: m[2].trim() });
  return out;
}

export function readMinutes(md: string): number {
  return Math.max(1, Math.round(md.split(/\s+/).length / 200));
}
