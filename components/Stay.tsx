"use client";
import { useRef, useState, type KeyboardEvent } from "react";
import Pic from "./Pic";
import { SITE, SUITES } from "@/lib/data";

/** Arrow-key support shared by every tab list on the page. */
export function tabKeys(e: KeyboardEvent<HTMLElement>, i: number, n: number, set: (i: number) => void) {
  const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
  if (!d) return;
  e.preventDefault();
  const j = (i + d + n) % n; set(j);
  (e.currentTarget.parentElement!.querySelectorAll<HTMLElement>("[role=tab]")[j])?.focus({ preventScroll: true });
}

export default function Stay() {
  const [i, set] = useState(0);
  const seen = useRef(new Set([0]));
  seen.current.add(i);
  const s = SUITES[i];
  const side = (v: number) => `${Math.sqrt(v / 287) * 100}%`;
  return (
    <section id="stay" className="sec stay">
      <div className="wrap stay-grid">
        <div className="stay-l">
          <h2 data-split>Suites that live like residences.</h2>
          <div className="suite-tabs" role="tablist" aria-label="Suite categories" aria-orientation="vertical">
            {SUITES.map((x, k) => (
              <button key={x.id} role="tab" id={`t-${x.id}`} aria-selected={k === i} aria-controls="suite" tabIndex={k === i ? 0 : -1}
                onClick={() => set(k)} onKeyDown={(e) => tabKeys(e, i, SUITES.length, set)}>
                <span>{x.name}</span><em>{x.sqm} sqm</em>
              </button>
            ))}
          </div>
        </div>
        <div className="stay-r" id="suite" role="tabpanel" aria-labelledby={`t-${s.id}`}>
          <div className="swap reveal">
            {SUITES.map((x, k) => seen.current.has(k) && (
              <div key={x.id} className="louvre" data-on={k === i} aria-hidden={k !== i}>
                <Pic n={x.img} w={1400} h={x.h} alt={x.name} sizes="(max-width:900px) 100vw, 64vw" />
              </div>
            ))}
          </div>
          <div className="suite-info">
            <div className="plan" aria-hidden="true">
              <i style={{ width: side(s.sqm), height: side(s.sqm) }} />
            </div>
            <div className="suite-size"><b>{s.sqm}</b><span>sqm</span></div>
            <div className="suite-txt"><h3>{s.name}</h3><p>Sleeps {s.sleeps}. {s.bed}.</p></div>
            <a className="btn purple" href={SITE + s.href} target="_blank" rel="noopener" aria-label={`Explore the ${s.name}`}>Explore</a>
          </div>
        </div>
      </div>
    </section>
  );
}
