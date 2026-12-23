"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { EMAIL, GITHUB, ROLES } from "@/lib/data";

const WINDOWS = [
  { url: "himatifa.or.id", img: "img/himatifa.jpg", name: "HIMATIFA", alt: "HIMATIFA website home page" },
  { url: "jagaserumah.vercel.app", img: "img/satu.jpg", name: "SATU RUMAH", alt: "SATU RUMAH landing page with a health center dashboard" },
  { url: "kala-indol.vercel.app", img: "img/kala.jpg", name: "KalaPOS", alt: "KalaPOS landing page" },
];

const FIGURES = [
  { n: 124, dec: 0, label: "end-to-end checks in CI on a live production platform" },
  { n: 0.81, dec: 2, label: "cross-validated AUC, TB cough screening on 1,128 recordings" },
  { n: 29, dec: 0, label: "older adults screened with a web app I built" },
];

const reduced = () => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Slot 2 is the front window; the others move back one place. */
function bringForward(slots: number[], i: number) {
  const cur = slots[i];
  if (cur === 2) return slots;
  return slots.map((s, j) => (j === i ? 2 : s > cur ? s - 1 : s));
}

export default function Hero() {
  const [slots, setSlots] = useState([0, 1, 2]);
  const heroRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const rotRef = useRef<HTMLSpanElement>(null);
  const figsRef = useRef<HTMLDivElement>(null);
  const held = useRef(0);
  const raf = useRef(0);

  // Cycle the back window to the front every few seconds, unless the visitor is using the stack.
  useEffect(() => {
    if (reduced()) return;
    const id = setInterval(() => {
      if (Date.now() - held.current < 9000 || document.hidden || stackRef.current?.matches(":hover")) return;
      setSlots((s) => bringForward(s, s.indexOf(0)));
    }, 4200);
    return () => clearInterval(id);
  }, []);

  // Typing role text.
  useEffect(() => {
    const el = rotRef.current;
    if (!el) return;
    let alive = true;
    let i = 0;
    if (reduced()) {
      const id = setInterval(() => { i = (i + 1) % ROLES.length; el.textContent = ROLES[i]; }, 3000);
      return () => clearInterval(id);
    }
    (async () => {
      await sleep(2600);
      while (alive) {
        const cur = ROLES[i];
        for (let k = cur.length; k >= 0 && alive; k--) { el.textContent = cur.slice(0, k); await sleep(32); }
        i = (i + 1) % ROLES.length;
        const next = ROLES[i];
        for (let k = 1; k <= next.length && alive; k++) { el.textContent = next.slice(0, k); await sleep(60); }
        await sleep(2200);
      }
    })();
    return () => { alive = false; };
  }, []);

  // Count the figures up the first time they come into view.
  useEffect(() => {
    const box = figsRef.current;
    if (!box || reduced()) return;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      box.querySelectorAll<HTMLElement>("b[data-n]").forEach((b) => {
        const to = Number(b.dataset.n), dec = Number(b.dataset.dec), t0 = performance.now();
        const step = (t: number) => {
          const k = Math.min(1, (t - t0) / 1400), e = 1 - (1 - k) ** 3;
          b.textContent = (to * e).toFixed(dec);
          if (k < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }, { threshold: 0.4 });
    io.observe(box);
    return () => io.disconnect();
  }, []);

  // Mint glow and window parallax follow the mouse.
  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || reduced() || raf.current) return;
    const { clientX: x, clientY: y } = e;
    raf.current = requestAnimationFrame(() => {
      raf.current = 0;
      const hero = heroRef.current, stack = stackRef.current;
      if (!hero || !stack) return;
      const r = hero.getBoundingClientRect(), s = stack.getBoundingClientRect();
      hero.style.setProperty("--gx", `${x - r.left}px`);
      hero.style.setProperty("--gy", `${y - r.top}px`);
      stack.style.setProperty("--px", ((x - s.left) / s.width - 0.5).toFixed(3));
      stack.style.setProperty("--py", ((y - s.top) / s.height - 0.5).toFixed(3));
    });
  };
  const onLeave = () => {
    stackRef.current?.style.setProperty("--px", "0");
    stackRef.current?.style.setProperty("--py", "0");
  };

  return (
    <header className="hero band" id="top" ref={heroRef} onPointerMove={onMove} onPointerLeave={onLeave}>
      <div className="wrap top">
        <div>
          <div className="who in" style={{ "--i": 0 } as CSSProperties}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="img/me/avatar.jpg" alt="Portrait of Muhammad Arya" width={480} height={480} />
            <span className="status"><i aria-hidden="true" />Open to remote part-time work</span>
          </div>
          <h1 className="in" style={{ "--i": 0 } as CSSProperties}>Muhammad Arya Putra Rhiswanto</h1>
          <div className="role in" style={{ "--i": 1 } as CSSProperties}>
            <span className="sr">Software engineer: full-stack, front-end and back-end developer</span>
            <span ref={rotRef} aria-hidden="true">{ROLES[0]}</span>
            <span className="caret" aria-hidden="true" />
          </div>
          <p className="in" style={{ "--i": 2 } as CSSProperties}>
            Informatics undergraduate at Universitas Muhammadiyah Surabaya. I build web apps and APIs end to end, from the
            database to the interface, take them to production, and add ML where it earns its place. Available for remote
            part-time work from Surabaya (UTC+7).
          </p>
          <div className="cta in" style={{ "--i": 3 } as CSSProperties}>
            <a className="btn p" href="#work">See my work</a>
            <a className="btn s" href={GITHUB}>GitHub</a>
          </div>
          <div className="mail in" style={{ "--i": 4 } as CSSProperties}>{EMAIL}</div>
        </div>
        <div>
          <div className="stack3" ref={stackRef} aria-label="Screenshots of three live projects">
            {WINDOWS.map((w, i) => (
              <button
                key={w.url}
                type="button"
                className="win"
                data-s={slots[i]}
                style={{ "--i": i } as CSSProperties}
                aria-label={`Bring ${w.name} to the front`}
                onClick={() => { held.current = Date.now(); setSlots((s) => bringForward(s, i)); }}
              >
                <i>{w.url}</i>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={w.img} alt={w.alt} width={1200} height={750} />
              </button>
            ))}
          </div>
          <p className="hint">Click a window to bring it forward</p>
        </div>
      </div>
      <div className="wrap figs" ref={figsRef}>
        {FIGURES.map((f) => (
          <div key={f.label}><b data-n={f.n} data-dec={f.dec}>{f.n.toFixed(f.dec)}</b><span>{f.label}</span></div>
        ))}
        <div><b>C1</b><span>English (EF SET)</span></div>
      </div>
    </header>
  );
}
