/** Line icons in the site's style: 24px grid, 1.6 stroke, currentColor. */

const P: Record<string, string> = {
  heart: "M12 20.5s-7.5-4.6-7.5-10.4A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.7c0 5.8-7.5 10.4-7.5 10.4ZM7.5 12h2.2l1.3-2.4 2 4.6 1.3-2.2h2.2",
  pulse: "M3 12h4l2-5 4 10 2-5h6",
  valve: "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM12 12 6 8.3M12 12l6-3.7M12 12v8",
  child: "M12 7.5a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2ZM8 21v-5.5L6 12.6l2.6-2.6h6.8l2.6 2.6-2 2.9V21M10.4 21v-4.5h3.2V21M10.6 13.2s.5.9 1.4.9 1.4-.9 1.4-.9",
  vessel: "M4 4c4 0 4 6 8 6s4-6 8-6M4 20c4 0 4-6 8-6s4 6 8 6M8.5 9.5v5M15.5 9.5v5",
  lungs: "M12 3v8M12 11c-1 1.5-3 2-3 2M12 11c1 1.5 3 2 3 2M9 7.5C6 7 3.5 10 3.5 15c0 3 1.2 4.5 3 4.5 2.5 0 3.5-2 3.5-5V9.5M15 7.5c3-.5 5.5 2.5 5.5 7.5 0 3-1.2 4.5-3 4.5-2.5 0-3.5-2-3.5-5V9.5",
  stethoscope: "M5 3v6a5 5 0 0 0 10 0V3M5 3h2M13 3h2M10 14v2.5a4.5 4.5 0 0 0 9 0V14M19 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
  clock: "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM12 7.5V12l3 2",
  rupee: "M7 4.5h10M7 8.5h10M7 4.5h3.5a4 4 0 0 1 0 8H7l7.5 7",
  shield: "M12 3 4.5 6v5.5c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6L12 3ZM8.8 12l2.2 2.2 4.4-4.4",
  alert: "M12 3.5 2.5 20h19L12 3.5ZM12 10v4.5M12 17.2v.3",
  pen: "M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4ZM13.5 6.5l4 4",
  book: "M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15ZM4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7.5h8M8 11h6",
  calendar: "M4 6.5h16V20H4zM4 10.5h16M8 3.5v5M16 3.5v5",
  question: "M21 12a8.5 8.5 0 0 1-12.4 7.6L4 20.8l1.2-4.4A8.5 8.5 0 1 1 21 12ZM9.8 9.6a2.3 2.3 0 1 1 3 2.2c-.5.2-.8.6-.8 1.1v.6M12 16v.2",
  check: "M4.5 12.5 9.5 17.5 19.5 6.5",
  user: "M12 11.5a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.5 21c0-4.1 3.4-7 7.5-7s7.5 2.9 7.5 7",
  scan: "M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16M7 12h2l1.5-3 3 6 1.5-3h2",
  pill: "M10.2 20.3a4.9 4.9 0 0 1-6.9-6.9l9.5-9.5a4.9 4.9 0 0 1 6.9 6.9l-9.5 9.5ZM8 8.7l7.3 7.3",
  bowl: "M3.5 11.5h17a8.5 8.5 0 0 1-17 0ZM8 20.5h8M9 8c0-1.5 1.5-1.5 1.5-3S9 3.5 9 3.5M14 8c0-1.5 1.5-1.5 1.5-3S14 3.5 14 3.5",
  walk: "M13.5 5.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM9 22l2.5-7.5 3 3V22M7 12.5l2.5-4 4.5-1 2.5 4 3 1M11.5 14.5 12.5 9",
  scale: "M12 3.5v17M7 20.5h10M4 7.5h16M4 7.5 1.5 14a3 3 0 0 0 5 0L4 7.5ZM20 7.5 17.5 14a3 3 0 0 0 5 0L20 7.5Z",
  sparkle: "M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.4 2.4M15.3 15.3l2.4 2.4M6.3 17.7l2.4-2.4M15.3 8.7l2.4-2.4",
  clipboard: "M8.5 4.5H6.5A1.5 1.5 0 0 0 5 6v14a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 20V6a1.5 1.5 0 0 0-1.5-1.5h-2M9 3h6v3H9zM8.5 11h7M8.5 15h5",
  phone: "M5 3.5h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 6.6 6.6l1.4-2.3 4.5 1.8V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.1 1.5 1.5 0 0 1 5 3.5Z",
  chat: "M4 20l1.3-4A8 8 0 1 1 8.4 19Z",
  quote: "M5 17.5c0-4 1.5-7 5-9M5 17.5h4.5V13H5M13.5 17.5c0-4 1.5-7 5-9M13.5 17.5H18V13h-4.5",
  hospital: "M4 21V7.5L12 3l8 4.5V21M4 21h16M10.5 10.5h3M12 9v3M9 21v-4.5h6V21",
  compass: "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM15.5 8.5l-2 5-5 2 2-5 5-2Z",
  scalpel: "M3.5 20.5 13 11l2.5 2.5L6 23M13 11l6.5-6.5a1.8 1.8 0 0 1 2.5 2.5L15.5 13.5",
  info: "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM12 11v5.5M12 7.8v.2",
  link: "M10 14a4 4 0 0 0 5.7 0l3.3-3.3A4 4 0 0 0 13.3 5l-1 1M14 10a4 4 0 0 0-5.7 0L5 13.3A4 4 0 0 0 10.7 19l1-1",
  arrow: "M4 12h15M13 6l6 6-6 6",
  list: "M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01",
  family: "M8 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM16.5 9.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM3.5 20v-4a4.5 4.5 0 0 1 9 0v4M13 20v-3a3.5 3.5 0 0 1 7 0v3",
  globe: "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM3.5 12h17M12 3.5c2.3 2.3 3.4 5.2 3.4 8.5s-1.1 6.2-3.4 8.5c-2.3-2.3-3.4-5.2-3.4-8.5s1.1-6.2 3.4-8.5Z",
  map: "M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11ZM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
};

export type IconName = keyof typeof P;

export function Icon({ name, className }: { name: string; className?: string }) {
  const d = P[name] ?? P.pulse;
  return (
    <svg
      className={className ?? "icn"}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={d} />
    </svg>
  );
}

/** Pick a relevant icon for a section heading. */
export function iconFor(title: string): string {
  const t = title.toLowerCase();
  const rules: [RegExp, string][] = [
    [/\bmyths?\b/, "sparkle"],
    [/\b(cost|costs|charges?|price|insurance|schemes?|afford|estimates?)\b/, "rupee"],
    [/\b(diet|eat|eating|food|meals?|salt|oil)\b/, "bowl"],
    [/\b(recover|recovery|timeline|return|wait|timing|age)\b|how long|when can/, "clock"],
    [/\b(risks?|risky|safe|safety|danger|serious|protect)\b/, "shield"],
    [/\b(child|children|newborn|baby|parents?|family|elderly|older)\b/, "family"],
    [/\bvalves?\b/, "valve"],
    [/\b(lungs?|pleura|nodules?|empyema|fluid|pus)\b|chest wall/, "lungs"],
    [/\b(legs?|veins?|aneurysms?|vessels?|vascular)\b|blood flow/, "vessel"],
    [/\b(tests?|scans?|echo|echocardiogram|angiography|reports?|ecg|tmt|diagnosed|diagnosis)\b/, "scan"],
    [/\b(medicines?|drugs?|warfarin|tablets?)\b|blood thinner/, "pill"],
    [/\b(exercise|walk|walking|rehab|rehabilitation|activity|active)\b/, "walk"],
    [/\b(specialist|surgeon|cardiologist|consult|choose)\b|second opinion/, "stethoscope"],
    [/\b(decide|better|versus|vs|difference|compare|which)\b/, "scale"],
    [/\b(surgery|operation|procedure|repair|replace|replacement|bypass|stents?|angioplasty|cuts?)\b/, "scalpel"],
    [/\b(symptoms?|signs?|need|necessary)\b|when to/, "alert"],
    [/\bwhat (is|does)\b|\bmeans?\b|\bwhy\b/, "info"],
    [/\b(heart|arter(y|ies)|blockages?)\b/, "heart"],
  ];

  for (const [re, n] of rules) if (re.test(t)) return n;
  return "pulse";
}

export const CLUSTER_ICON: Record<string, string> = {
  "Blocked heart arteries": "heart",
  "Heart valves": "valve",
  "Children's heart surgery": "child",
  "Minimally invasive surgery": "scalpel",
  "Vascular surgery": "vessel",
  "Lung and chest surgery": "lungs",
  "Choosing a specialist and recovery": "compass",
};
