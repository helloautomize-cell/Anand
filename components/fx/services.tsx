// @ts-nocheck
"use client";
import { useFx } from "@/lib/fx";
import { isOpenNow, openText as siteOpenText } from "@/lib/site";

const fx = () => {
  (() => {
    const $ = (s) => document.querySelector(s),
      $$ = (s) => [...document.querySelectorAll(s)];
    const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)),
      sm = (x) => {
        x = clamp(x);
        return x * x * (3 - 2 * x);
      };
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = innerWidth,
      H = innerHeight;
    const FR = [];

    const setTs = (b) => {
      document.documentElement.classList.toggle("big", b);
      $("#tsA")?.classList.toggle("on", !b);
      $("#tsB")?.classList.toggle("on", b);
      try {
        localStorage.setItem("ahc-ts", b ? "1" : "0");
      } catch (e) {}
    };
    try {
      if (localStorage.getItem("ahc-ts") === "1") setTs(true);
    } catch (e) {}
    if ($("#tsA")) $("#tsA").onclick = () => setTs(false);
    if ($("#tsB")) $("#tsB").onclick = () => setTs(true);

    const isOpen = isOpenNow();
    const openText = siteOpenText();
    const fine = matchMedia("(pointer:fine)").matches,
      curEl = $(".cur"),
      ring = $(".cur .hring");
    let mxp = -100,
      myp = -100,
      rx = -100,
      ry = -100;

    setTimeout(() => $("#sv-hero")?.classList.add("go"), RM ? 0 : 120);
    const od = $("#svDot"),
      ot = $("#svOpen");
    if (ot) {
      ot.textContent = openText;
      if (!isOpen) od?.classList.add("off");
    }

    const lis = $$(".sv-li"),
      pns = $$(".sv-pn"),
      rooms = $$(".sv-room"),
      K = lis.map((b) => b.dataset.k);
    function pick(k, scroll) {
      if (!K.includes(k)) return;
      lis.forEach((b) => {
        const on = b.dataset.k === k;
        b.classList.toggle("on", on);
        b.setAttribute("aria-selected", String(on));
        b.tabIndex = on ? 0 : -1;
        if (on && innerWidth < 1100)
          b.scrollIntoView({ block: "nearest", inline: "center", behavior: RM ? "auto" : "smooth" });
      });
      pns.forEach((p) => {
        const on = p.id === k;
        if (on) {
          p.classList.remove("on");
          void p.offsetWidth;
        }
        p.classList.toggle("on", on);
        p.setAttribute("aria-hidden", String(!on));
      });
      rooms.forEach((r) => r.classList.toggle("on", r.dataset.k === k));
      if (scroll) {
        const t = $("#sv-list").getBoundingClientRect().top + scrollY - 90;
        scrollTo({ top: t, behavior: RM ? "auto" : "smooth" });
      }
    }
    lis.forEach((b) => (b.onclick = () => pick(b.dataset.k)));
    $(".sv-ls")?.addEventListener("keydown", (e) => {
      if (!["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
      e.preventDefault();
      const i = lis.findIndex((b) => b.classList.contains("on"));
      let n = i;
      if (e.key === "ArrowDown" || e.key === "ArrowRight") n = (i + 1) % lis.length;
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") n = (i - 1 + lis.length) % lis.length;
      if (e.key === "Home") n = 0;
      if (e.key === "End") n = lis.length - 1;
      pick(K[n]);
      lis[n].focus();
    });
    $$("[data-go]").forEach((a) =>
      a.addEventListener("click", (e) => {
        e.preventDefault();
        pick(a.dataset.go, true);
      })
    );
    rooms.forEach((r) => {
      r.addEventListener("click", () => pick(r.dataset.k, true));
      r.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          pick(r.dataset.k, true);
        }
      });
    });
    const openHash = () => {
      const h = decodeURIComponent(location.hash.slice(1));
      if (K.includes(h)) setTimeout(() => pick(h, true), 120);
    };
    openHash();
    addEventListener("hashchange", openHash);
    if (!RM) {
      const seq = K.slice(1).concat(K[0]);
      let qi = 0,
        ron = true;
      const roof = $(".sv-roof");
      roof?.addEventListener("mouseenter", () => (ron = false));
      roof?.addEventListener("mouseleave", () => (ron = true));
      setInterval(() => {
        if (!ron || innerWidth < 980) return;
        rooms.forEach((r) => r.classList.remove("on"));
        rooms.find((r) => r.dataset.k === seq[qi % seq.length])?.classList.add("on");
        qi++;
      }, 1500);
    }

    const track = $("#svTrack"),
      steps = $$(".sv-st");
    if (track)
      FR.push(() => {
        const r = track.getBoundingClientRect();
        const horizontal = innerWidth > 900;
        const span = horizontal ? r.width : r.height;
        let p;
        if (horizontal) {
          const lead = W * 0.125;
          const center = W * 0.5 - r.left;
          p = clamp((center - lead) / Math.max(1, r.width - lead * 2));
        } else {
          const lead = r.height * 0.12;
          const center = H * 0.55 - r.top;
          p = clamp((center - lead) / Math.max(1, span - lead * 2));
        }
        track.style.setProperty("--p", sm(p));
        steps.forEach((s, i) => s.classList.toggle("on", p >= i / 4 + 0.08));
      });

    const nums = $$("[data-to]");
    if (!RM)
      nums.forEach((n) => (n.textContent = "0"));
    const ioN = new IntersectionObserver(
      (es) =>
        es.forEach((en) => {
          if (!en.isIntersecting) return;
          const n = en.target,
            to = +n.dataset.to,
            t0 = performance.now();
          if (RM) {
            n.textContent = to;
          } else {
            const tick = (t) => {
              const x = clamp((t - t0) / 1000);
              n.textContent = Math.round(to * (1 - Math.pow(1 - x, 3)));
              if (x < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          }
          ioN.unobserve(n);
        }),
      { threshold: 0.4 }
    );
    nums.forEach((n) => ioN.observe(n));

    const ioC = new IntersectionObserver(
      (es) => es.forEach((en) => en.target.classList.toggle("in", en.isIntersecting)),
      { threshold: 0.5 }
    );
    ioC.observe($(".sv-clock"));

    const io = new IntersectionObserver(
      (es) => es.forEach((en) => en.target.classList.toggle("in", en.isIntersecting)),
      { rootMargin: "0px 0px -12%", threshold: 0.01 }
    );
    $$("[data-rv]").forEach((el) => io.observe(el));
    const ioLines = new IntersectionObserver(
      (es) => es.forEach((en) => en.target.classList.toggle("in", en.isIntersecting)),
      { threshold: 0.4 }
    );
    $$("h2").forEach((el) => ioLines.observe(el));

    if (!RM && fine && curEl) {
      addEventListener("mousemove", (e) => {
        mxp = e.clientX;
        myp = e.clientY;
      });
      curEl.style.opacity = 1;
      FR.push(() => {
        rx += (mxp - rx) * 0.12;
        ry += (myp - ry) * 0.12;
        curEl.style.transform = `translate(${mxp}px,${myp}px) translate(-50%,-50%)`;
        ring.style.transform = `translate(${rx - mxp}px,${ry - myp}px)`;
      });
      $$("a,button,summary,[data-cur]").forEach((el) => {
        el.addEventListener("mouseenter", () => document.documentElement.classList.add("cur-big"));
        el.addEventListener("mouseleave", () => document.documentElement.classList.remove("cur-big"));
      });
    }

    const hd = $("#hdr"),
      prog = $("#prog"),
      mbar = $("#mbar"),
      scspy = $$("[data-hdr]");
    let lastY = 0;
    FR.push(() => {
      const y = scrollY;
      prog.style.transform = `scaleX(${clamp(y / (document.documentElement.scrollHeight - innerHeight || 1))})`;
      let mode = "l";
      for (const sec of scspy) {
        const r = sec.getBoundingClientRect();
        if (r.top <= 50 && r.bottom > 50) {
          mode = sec.dataset.hdr;
          break;
        }
      }
      hd?.classList.toggle("float", y > 30);
      hd?.classList.toggle("dk", mode === "d" && y > 30);
      if (Math.abs(y - lastY) > 10) {
        hd?.classList.toggle("hide", y > lastY && y > 700);
        lastY = y;
      }
      mbar?.classList.toggle("on", y > H * 0.7);
    });

    const onResize = () => {
      W = innerWidth;
      H = innerHeight;
    };
    addEventListener("resize", onResize);
    let raf, tt = performance.now();
    const step = (t) => {
      if (t - tt > 15) {
        FR.forEach((f) => f());
        tt = t;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  })();
};

export default function ServicesFx() {
  useFx(fx);
  return null;
}
