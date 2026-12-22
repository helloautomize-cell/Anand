"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useFx } from "@/lib/fx";

/* Site nav script + keyboard focus support. */
const navFx = () => {
  const dd = document.querySelector(".nav .dd") as HTMLElement | null;
  if (dd) {
    const b = dd.querySelector(".ddb") as HTMLButtonElement;
    let t: ReturnType<typeof setTimeout>;
    const fine = matchMedia("(pointer:fine)").matches;
    const set = (o: boolean) => {
      dd.classList.toggle("open", o);
      b.setAttribute("aria-expanded", String(o));
      if (!o && document.activeElement === b) b.blur();
    };
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      // keyboard activation (detail 0) always opens; mouse toggles
      if (e.detail === 0) set(true);
      else set(!dd.classList.contains("open"));
    });
    if (fine) {
      dd.addEventListener("pointerenter", () => {
        clearTimeout(t);
        set(true);
      });
      dd.addEventListener("pointerleave", () => {
        t = setTimeout(() => set(false), 180);
      });
    }
    dd.addEventListener("focusin", () => {
      clearTimeout(t);
      set(true);
    });
    dd.addEventListener("focusout", (e) => {
      if (!dd.contains((e as FocusEvent).relatedTarget as Node))
        t = setTimeout(() => set(false), 120);
    });
    document.addEventListener("click", (e) => {
      if (!dd.contains(e.target as Node)) set(false);
    });
    addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        const wasOpen = dd.classList.contains("open");
        set(false);
        if (wasOpen && dd.contains(document.activeElement)) b.focus();
      }
    });
    dd.querySelectorAll(".mi").forEach((m, i) =>
      (m as HTMLElement).style.setProperty("--d", i * 0.03 + "s")
    );
    new MutationObserver(() => {
      if (document.querySelector("#hdr")!.classList.contains("hide")) set(false);
    }).observe(document.querySelector("#hdr")!, {
      attributes: true,
      attributeFilter: ["class"],
    });
  }
  const mm = document.querySelector("#mm") as HTMLElement;
  const tog = document.querySelector(".mtog") as HTMLButtonElement;
  const ms = (o: boolean) => {
    mm.classList.toggle("open", o);
    document.body.classList.toggle("mm-lock", o);
    tog.setAttribute("aria-expanded", String(o));
    if (o) (mm.querySelector(".mm-x") as HTMLElement)?.focus();
  };
  tog.onclick = () => ms(true);
  (mm.querySelector(".mm-x") as HTMLElement).onclick = () => ms(false);
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") ms(false);
  });
  mm.querySelectorAll("nav>a,.mm-tl a").forEach((a) =>
    a.addEventListener("click", () => ms(false))
  );
  const tb = mm.querySelector(".mm-tb") as HTMLElement;
  const tl = mm.querySelector(".mm-tl") as HTMLElement;
  tb.onclick = () => {
    const o = !tl.classList.contains("open");
    tl.classList.toggle("open", o);
    tb.setAttribute("aria-expanded", String(o));
  };
  mm.querySelectorAll("nav>a,.mm-tb").forEach((a, i) =>
    (a as HTMLElement).style.setProperty("--d", 0.15 + i * 0.05 + "s")
  );
};

/* Section links stay highlighted on their child pages. */
const SECTIONS = ["/answers/", "/patient-guides/"];
const isHere = (href: string, pn: string) =>
  href === pn || (SECTIONS.includes(href) && pn.startsWith(href));

function applyHere(pathname: string) {
  const pn = pathname.endsWith("/") ? pathname : pathname + "/";
  document.querySelectorAll<HTMLElement>(".nav a").forEach((a) => {
    const href = a.getAttribute("href") ?? "";
    const isMi = a.classList.contains("mi");
    a.classList.toggle(isMi ? "here" : "on", isHere(href, pn));
  });
  document.querySelectorAll<HTMLElement>(".mm nav>a").forEach((a) => {
    a.classList.toggle("on", isHere(a.getAttribute("href") ?? "", pn));
  });
  const dd = document.querySelector(".nav .dd");
  dd?.classList.toggle("on", pn.startsWith("/treatments/"));
}

/*
 * Red cursor dot. The page scripts ease the dot towards the pointer a fixed fraction
 * per frame, so on a slow or busy frame rate it trails far behind the real pointer.
 * This keeps it locked to the pointer instead: smoothing is based on elapsed time
 * (same feel as before at 60fps, but it still catches up on slow frames), and one
 * shared loop owns the position on every page.
 * The look (size, colour, hover growth) is unchanged.
 */
function useCursorSync() {
  useEffect(() => {
    const cur = document.querySelector<HTMLElement>(".cur");
    if (
      !cur ||
      !matchMedia("(pointer:fine)").matches ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const root = document.documentElement;
    let x = -100,
      y = -100,
      tx = -100,
      ty = -100,
      last = 0,
      raf = 0,
      seen = false;
    const draw = () => {
      cur.style.transform = `translate3d(${x}px,${y}px,0)`;
    };
    const step = (t: number) => {
      const dt = Math.min(Math.max(t - last, 1), 100);
      last = t;
      const a = 1 - Math.exp(-dt / 75);
      x += (tx - x) * a;
      y += (ty - y) * a;
      if (Math.abs(tx - x) < 0.1 && Math.abs(ty - y) < 0.1) {
        x = tx;
        y = ty;
        raf = 0;
      } else {
        raf = requestAnimationFrame(step);
      }
      draw();
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      tx = e.clientX;
      ty = e.clientY;
      if (!seen) {
        seen = true;
        x = tx;
        y = ty;
        draw();
      }
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(step);
      }
    };
    /* The dot's label: "Read" on article cards, "Book" on consultation buttons. */
    const label = cur.querySelector("b");
    const over = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.("[data-cur]");
      if (!el || !label) return;
      const v = el.getAttribute("data-cur");
      label.textContent = v && v !== "true" ? v : el.classList.contains("an-card") ? "Read" : "Book";
    };
    root.classList.add("cur-sync");
    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerover", over, { passive: true });
    return () => {
      removeEventListener("pointermove", move);
      removeEventListener("pointerover", over);
      if (label) label.textContent = "Book";
      cancelAnimationFrame(raf);
      root.classList.remove("cur-sync");
      cur.style.transform = "";
    };
  }, []);
}

export function NavFx() {
  const pn = usePathname();
  useFx(navFx);
  useCursorSync();
  useEffect(() => {
    applyHere(pn);
  }, [pn]);
  return null;
}
