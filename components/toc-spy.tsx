"use client";

import { useFx } from "@/lib/fx";

/**
 * "On this page" summary that follows the reader: highlights the section in
 * view, fills the progress bar and keeps the active item visible in the list.
 * Works for every [data-toc] nav paired with a [data-art] article.
 */
const fx = () => {
  const navs = [...document.querySelectorAll<HTMLElement>("[data-toc]")];
  if (!navs.length) return;
  const run = () => {
    const H = innerHeight;
    navs.forEach((nav) => {
      const art = document.getElementById(nav.dataset.toc ?? "");
      if (!art) return;
      const secs = [...art.querySelectorAll<HTMLElement>("[data-sec]")];
      const links = [...nav.querySelectorAll<HTMLAnchorElement>("a[data-k]")];
      let k = 0;
      secs.forEach((s, i) => {
        if (s.getBoundingClientRect().top < H * 0.32) k = i;
      });
      links.forEach((l, i) => {
        const on = i === k;
        if (on !== l.classList.contains("on")) {
          l.classList.toggle("on", on);
          if (on) l.setAttribute("aria-current", "true");
          else l.removeAttribute("aria-current");
        }
        l.classList.toggle("done", i < k);
      });
      const r = art.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (H * 0.32 - r.top) / r.height));
      const bar = nav.querySelector<HTMLElement>(".bar i");
      if (bar) bar.style.transform = `scaleX(${p})`;
      const pct = nav.querySelector<HTMLElement>(".pct");
      if (pct) pct.textContent = `${Math.round(p * 100)}%`;
      const mob = document.querySelector<HTMLElement>(`[data-tocm="${nav.dataset.toc}"] .cur`);
      if (mob && links[k]) mob.textContent = links[k].dataset.label ?? "";
    });
  };
  let raf = 0;
  addEventListener(
    "scroll",
    () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(run);
    },
    { passive: true }
  );
  addEventListener("resize", run);
  run();
};

export function TocSpy() {
  useFx(fx);
  return null;
}
