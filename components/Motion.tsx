"use client";

import { useEffect } from "react";

/** Page-wide motion: scroll progress bar, active nav link, and reveal-on-scroll for `.rv` elements. */
export default function Motion() {
  useEffect(() => {
    const cleanups: (() => void)[] = [];
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Reveal: only elements below the first screen start hidden, so nothing visible at load waits for a scroll.
    if (!reduced && "IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.classList.remove("pre");
          io.unobserve(el);
          setTimeout(() => { el.style.transitionDelay = ""; }, 1000);
        }
      }, { rootMargin: "0px 0px -6% 0px" });
      const perParent = new Map<Element | null, number>();
      document.querySelectorAll<HTMLElement>(".rv").forEach((el) => {
        if (el.getBoundingClientRect().top < innerHeight) return;
        const i = perParent.get(el.parentElement) ?? 0;
        perParent.set(el.parentElement, i + 1);
        el.style.transitionDelay = `${Math.min((i % 3) * 90, 270)}ms`;
        el.classList.add("pre");
        io.observe(el);
      });
      cleanups.push(() => io.disconnect());
    }

    // Highlight the nav link of the section in the middle of the screen.
    const links = [...document.querySelectorAll<HTMLAnchorElement>("nav a")];
    const so = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) for (const a of links) a.classList.toggle("on", a.hash === `#${e.target.id}`);
    }, { rootMargin: "-45% 0px -50% 0px" });
    for (const a of links) { const s = document.getElementById(a.hash.slice(1)); if (s) so.observe(s); }
    cleanups.push(() => so.disconnect());

    // Scroll progress bar.
    const bar = document.getElementById("prog");
    let raf = 0;
    const onScroll = () => {
      if (raf || !bar) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const h = document.documentElement;
        bar.style.transform = `scaleX(${h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)})`;
      });
    };
    addEventListener("scroll", onScroll, { passive: true });
    cleanups.push(() => removeEventListener("scroll", onScroll));

    return () => cleanups.forEach((f) => f());
  }, []);

  return <div id="prog" />;
}
