"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import DepthPhoto from "./DepthPhoto";

const clock = (t: number) => { const m = Math.round((5 * 60 + 20 + t * 130) / 5) * 5; return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`; };
const phase = (t: number) => (t < 0.28 ? "night" : t < 0.72 ? "dawn" : "day");
const LABEL = { night: "Before dawn", dawn: "First light", day: "Good morning" } as const;

/** The hero holds while the page scrolls: scroll distance is the sun's height. */
export default function Hero() {
  const time = useRef(0);
  const track = useRef<HTMLElement>(null);
  const [t, setT] = useState(0);

  useEffect(() => {
    const apply = (v: number) => { time.current = v; setT(Math.round(v * 100) / 100); };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { apply(1); return; }
    gsap.registerPlugin(ScrollTrigger);
    const o = { v: 0 };
    const tl = gsap.timeline({
      scrollTrigger: { trigger: track.current, start: () => `top ${document.querySelector<HTMLElement>(".head")!.offsetHeight}px`, end: "bottom bottom", scrub: 0.5, invalidateOnRefresh: true },
    });
    // the last stretch keeps full daylight on screen before the section lets go
    tl.to(o, { v: 1, duration: 0.88, ease: "none", onUpdate: () => apply(o.v) }).to({}, { duration: 0.12 });
    return () => { tl.scrollTrigger?.kill(); tl.kill(); };
  }, []);

  const ph = phase(t);
  return (
    <section id="top" className="hero-track" ref={track} aria-label="Welcome">
      <div className="sec hero" data-phase={ph}>
      <h1 className="sr-only">The Sakala Resort Bali: beachfront suites in Tanjung Benoa, Nusa Dua</h1>
      <div className="stage">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/bc-night.webp" srcSet="/img/bc-night-1000.webp 1000w, /img/bc-night.webp 1600w" sizes="(max-width: 899px) 60vw, 100vw" width={1600} height={1066} alt="" fetchPriority="high" />
        <DepthPhoto a="/img/bc-day.webp" b="/img/bc-night.webp" depth="/img/day-depth.webp" small="-1000" time={time} focus={[0.5, 0.47]} strength={0.034} zoom={0.2}
          label="The twin kulkul towers and infinity pool of Sakala Beach Club, shown as a three-dimensional scene moving from night to morning" />
      </div>
      <p className="dial wrap"><b>{clock(t)}</b><span>{LABEL[ph]}</span></p>
      </div>
    </section>
  );
}
