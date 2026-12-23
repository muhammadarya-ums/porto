"use client";

import { useState } from "react";
import { HOUSE, PCBS, type Board } from "@/lib/data";

function House() {
  const [i, setI] = useState(0);
  const cur = HOUSE[i];
  return (
    <div className="feature">
      <figure className="viewer light rv" style={{ margin: 0 }}>
        <div className="stage">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={cur.src} className="fade" src={`img/rumah/${cur.src}.jpg`} alt={cur.title} />
        </div>
        <figcaption><b>{cur.title}</b><span>{cur.note}</span></figcaption>
      </figure>
      <div className="info rv">
        <h3>House design, 6 × 12 m, in AutoCAD</h3>
        <p>
          A two-floor house where every line comes from Python scripts that drive AutoCAD over COM: floor plans,
          sections, facade and the electrical layout, in 2D and 3D in a single DWG. The same data feeds the Blender
          Cycles renders, so a change in the script updates every drawing and image.
        </p>
        <div className="facts">
          <div><b>11</b><span>A3 sheets, architecture and electrical</span></div>
          <div><b>3,500 VA</b><span>supply sized from a 2,721 VA load estimate</span></div>
          <div><b>15 / 19</b><span>lights and sockets on 7 breaker groups</span></div>
          <div><b>1 DWG</b><span>2D drawings and 3D model together</span></div>
        </div>
        <div className="thumbs" role="group" aria-label="House images">
          {HOUSE.map((h, k) => (
            <button key={h.src} type="button" className="thumb" aria-current={k === i} aria-label={h.title} onClick={() => setI(k)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`img/rumah/${h.src}.jpg`} alt="" loading="lazy" />
            </button>
          ))}
        </div>
        <div className="tags" style={{ marginTop: 16 }}>
          {["AutoCAD 2027", "Python (COM automation)", "Blender Cycles"].map((t) => <span key={t}>{t}</span>)}
        </div>
        <p className="note">Concept design for a portfolio piece. Structure and wiring have not been checked by a licensed engineer.</p>
      </div>
    </div>
  );
}

const ROV_VIEWS = [
  { key: "video", label: "Animation" },
  { key: "hero", label: "Still" },
  { key: "atas", label: "Top view" },
] as const;

function Rov() {
  const [v, setV] = useState<(typeof ROV_VIEWS)[number]["key"]>("video");
  return (
    <div className="feature flip">
      <figure className="viewer rv" style={{ margin: 0 }}>
        <div className="stage wide">
          {v === "video" ? (
            <video key="v" className="fade" src="img/rov/animasi.mp4" poster="img/rov/hero.jpg" autoPlay muted loop playsInline aria-label="BlueROV2 Heavy underwater animation" />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={v} className="fade" src={`img/rov/${v}.jpg`} alt={v === "atas" ? "Top view of the ROV" : "ROV near a pipeline"} style={v === "atas" ? { objectFit: "contain", background: "#fff" } : undefined} />
          )}
        </div>
        <figcaption><b>BlueROV2 Heavy, modeled from scratch</b><span>12 s animation, 1280 × 720, Blender</span></figcaption>
      </figure>
      <div className="info rv">
        <div className="toggle" role="group" aria-label="ROV view">
          {ROV_VIEWS.map((x) => (
            <button key={x.key} type="button" aria-pressed={v === x.key} onClick={() => setV(x.key)}>{x.label}</button>
          ))}
        </div>
        <h3>Underwater robot in Blender</h3>
        <p>
          A BlueROV2 Heavy with 8 thrusters, modeled part by part in five stages. The official CAD was used only as a
          measuring reference, and the result was checked against it by silhouette overlap. Thruster motion is logged
          frame by frame for the report.
        </p>
        <div className="tags">{["Blender", "Python scripting", "Cycles"].map((t) => <span key={t}>{t}</span>)}</div>
      </div>
    </div>
  );
}

function Pcb({ b, flip }: { b: Board; flip: boolean }) {
  const [v, setV] = useState(0);
  const view = b.views[v];
  return (
    <div className={`feature${flip ? " flip" : ""}`}>
      <figure className="viewer rv" style={{ margin: 0 }}>
        <div className="stage wide">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={view.src} className="fade" src={`img/pcb/${view.src}`} alt={`${b.name}: ${view.label}`} style={{ objectFit: "contain", background: view.dark ? "#0f1714" : "#f4f6f5" }} />
        </div>
        <figcaption><b>{b.name}</b><span>{view.label}</span></figcaption>
      </figure>
      <div className="info rv">
        <div className="toggle" role="group" aria-label={`${b.name} view`}>
          {b.views.map((x, k) => (
            <button key={x.src} type="button" aria-pressed={v === k} onClick={() => setV(k)}>{x.label}</button>
          ))}
        </div>
        <h3>{b.name}</h3>
        <p>{b.desc}</p>
        <div className="facts">{b.facts.map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}</div>
        <div className="tags">{b.stack.map((t) => <span key={t}>{t}</span>)}</div>
        <p className="note">Checked with KiCad ERC and DRC (0 errors). Not fabricated or tested on hardware yet.</p>
      </div>
    </div>
  );
}

export default function Design() {
  return (
    <section id="design" className="band more">
      <div className="wrap">
        <h2 className="rv">Engineering and 3D design</h2>
        <p className="lead rv">Work outside the browser: CAD drawings, 3D models{PCBS.length ? " and circuit boards" : ""}. Click the thumbnails and buttons to switch views.</p>
        <House />
        <Rov />
        {PCBS.map((b, k) => <Pcb key={b.name} b={b} flip={k % 2 === 0} />)}
      </div>
    </section>
  );
}
