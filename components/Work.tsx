"use client";

import { useMemo, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { flushSync } from "react-dom";
import { ALSO_BUILT, CATS, PROJECTS, type Cat } from "@/lib/data";

type Key = "all" | Cat;
const ORDER: Key[] = ["all", "fs", "fe", "be", "ai", "mob", "iot"];

/** Seconds for a screenshot to scroll from top to bottom: longer pages scroll longer. */
const scrollTime = (tall: number) => Math.max(1.5, (tall / 720 - 0.625) * 4.2).toFixed(1) + "s";

const Arrow = () => <span aria-hidden="true">&#8599;</span>;

export default function Work() {
  const [active, setActive] = useState<Key>("all");
  const gridRef = useRef<HTMLDivElement>(null);

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: PROJECTS.length };
    for (const p of PROJECTS) for (const k of p.cats) c[k] = (c[k] ?? 0) + 1;
    return c;
  }, []);

  const choose = (k: Key) => {
    const apply = () => {
      flushSync(() => setActive(k));
      // Cards revealed by a filter should not wait for a scroll.
      gridRef.current?.querySelectorAll(".pre").forEach((el) => el.classList.remove("pre"));
    };
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (doc.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) doc.startViewTransition(apply);
    else apply();
  };

  const spotlight = (e: PointerEvent<HTMLDivElement>) => {
    const card = (e.target as HTMLElement).closest<HTMLElement>(".card");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--x", `${e.clientX - r.left}px`);
    card.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <section id="work" className="band">
      <div className="wrap">
        <h2 className="rv">Selected work</h2>
        <p className="lead rv">
          Live products I designed, built and shipped. Filter by the kind of role you&apos;re hiring for, and hover a
          screenshot to scroll through the real site (captured 23 Dec 2026).
        </p>
        <div className="chips-bar rv" role="group" aria-label="Filter projects by role">
          {ORDER.map((k) => (
            <button key={k} type="button" className="chip" aria-pressed={active === k} onClick={() => choose(k)}>
              {k === "all" ? "All projects" : CATS[k]} <small>{counts[k] ?? 0}</small>
            </button>
          ))}
        </div>
        <div className="grid" ref={gridRef} onPointerMove={spotlight}>
          {PROJECTS.map((p, i) => (
            <article
              key={p.name}
              className="card rv"
              hidden={!(active === "all" || p.cats.includes(active))}
              style={{ viewTransitionName: `p${i}`, "--dur": scrollTime(p.tall) } as CSSProperties}
            >
              <div className="shot">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.tall ? `img/full/${p.img}.jpg` : `img/${p.img}.jpg`} alt={`Screenshot of ${p.name}`} loading="lazy" />
                {p.tall > 0 && <em>Scrolling the live site</em>}
              </div>
              <div className="t">
                <div className="yr">{p.year} · {p.cats.map((c) => CATS[c]).join(", ")}</div>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                {p.points && <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>}
                <div className="tags">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
                <div className="links">
                  <a href={p.live}>Live site <Arrow /></a>
                  {p.code && <a href={p.code}>Code <Arrow /></a>}
                </div>
              </div>
            </article>
          ))}
        </div>
        <ul className="list">
          {ALSO_BUILT.map(([t, d]) => <li key={t} className="rv"><b>{t}</b><span>{d}</span></li>)}
        </ul>
      </div>
    </section>
  );
}
