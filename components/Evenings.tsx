"use client";
import { useEffect, useRef, useState } from "react";
import Pic from "./Pic";
import { tabKeys } from "./Stay";
import { WEEK } from "@/lib/data";

export default function Evenings() {
  const [i, set] = useState(2);
  const [today, setToday] = useState(-1);
  const seen = useRef(new Set([2]));
  seen.current.add(i);
  useEffect(() => {
    const d = new Intl.DateTimeFormat("en-US", { weekday: "long", timeZone: "Asia/Makassar" }).format(new Date());
    const k = WEEK.findIndex((w) => w.day === d);
    if (k >= 0) { setToday(k); set(k); }
  }, []);
  return (
    <section id="evenings" className="sec nights">
      <div className="wrap nights-grid">
        <div className="swap reveal" id="night" role="tabpanel" aria-labelledby={`n-${i}`}>
          {WEEK.map((x, k) => seen.current.has(k) && (
            <div key={x.day} className="louvre" data-on={k === i} aria-hidden={k !== i}>
              <Pic n={x.img} w={1200} h={x.h} alt={`${x.day}: ${x.what}`} sizes="(max-width:900px) 100vw, 48vw" />
            </div>
          ))}
        </div>
        <div className="nights-r">
          <h2 data-split>Every night, something on.</h2>
          <div className="week" role="tablist" aria-label="Weekly evening programme" aria-orientation="vertical">
            {WEEK.map((x, k) => (
              <button key={x.day} id={`n-${k}`} role="tab" aria-selected={k === i} aria-controls="night" tabIndex={k === i ? 0 : -1}
                onClick={() => set(k)} onPointerEnter={(e) => e.pointerType === "mouse" && set(k)} onKeyDown={(e) => tabKeys(e, i, WEEK.length, set)}>
                <b>{x.day}</b><span>{x.what}</span><em>{k === today ? `Tonight, ${x.where}` : x.where}</em>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
