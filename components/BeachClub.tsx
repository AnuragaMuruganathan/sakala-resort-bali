"use client";
import { useState } from "react";
import Pic from "./Pic";
import { tabKeys } from "./Stay";
import { SITE, STAGES } from "@/lib/data";

export default function BeachClub() {
  const [i, set] = useState(1);
  const s = STAGES[i];
  return (
    <section id="beach-club" className="sec club" data-stage={s.id}>
      <div className="wrap club-grid">
        <div className="club-top">
          <h2 data-split>The beachfront heart of Sakala.</h2>
          <div className="club-copy" id="stage" role="tabpanel" aria-labelledby={`g-${s.id}`}>
            <h3 key={s.id + "h"}>{s.name}</h3>
            <p key={s.id}>{s.text}</p>
            <a className="btn solid" href={`${SITE}/beach-club`} target="_blank" rel="noopener">Explore the club</a>
          </div>
        </div>
        <div className="panels reveal" role="tablist" aria-label="A day at Sakala Beach Club">
          {STAGES.map((x, k) => (
            <button key={x.id} id={`g-${x.id}`} role="tab" aria-selected={k === i} aria-controls="stage" tabIndex={k === i ? 0 : -1} className="panel"
              onClick={() => set(k)} onPointerEnter={(e) => e.pointerType === "mouse" && set(k)} onKeyDown={(e) => tabKeys(e, i, STAGES.length, set)}>
              <span className="panel-img"><Pic n={x.img} w={x.w} h={x.h} alt={x.alt} pos={x.pos} sizes="(max-width:900px) 60vw, 50vw" /></span>
              <span className="panel-name">{x.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
