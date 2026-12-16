"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import Snap from "lenis/snap";

/** Smooth scroll, section fit, and the louvre / headline choreography. */
export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const headH = () => document.querySelector<HTMLElement>(".head")!.offsetHeight;
    const yOf = (el: Element) => Math.max(0, Math.round(el.getBoundingClientRect().top + scrollY - headH()));

    let lenis: Lenis | null = null, snap: Snap | null = null, offs: (() => void)[] = [];
    const tick = (t: number) => lenis?.raf(t * 1000);
    if (!still) {
      lenis = new Lenis({ duration: 1.05, smoothWheel: true, easing: (t) => 1 - Math.pow(1 - t, 3.2) });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
    }
    const buildSnap = () => {
      offs.forEach((f) => f()); offs = []; snap?.destroy(); snap = null;
      if (!lenis || !matchMedia("(min-width: 900px) and (min-height: 600px) and (pointer: fine)").matches) return;
      snap = new Snap(lenis, { type: "proximity", distanceThreshold: "38%", debounce: 260, duration: 0.85, easing: (t: number) => 1 - Math.pow(1 - t, 3) });
      document.querySelectorAll<HTMLElement>("main > section").forEach((s) => {
        // the hero rests at full daylight, its last screen, so the sunrise itself is never interrupted
        const y = s.id === "top" ? s.offsetHeight - (innerHeight - headH()) : yOf(s);
        const off = snap!.add(y); if (typeof off === "function") offs.push(off); });
    };
    buildSnap();

    const click = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href^="#"]');
      if (!a || e.metaKey || e.ctrlKey) return;
      const id = a.getAttribute("href")!; const el = document.querySelector<HTMLElement>(id);
      if (!el) return;
      e.preventDefault(); history.pushState(null, "", id);
      const y = id === "#top" ? 0 : yOf(el);
      snap?.stop();
      const done = () => { snap?.start(); el.setAttribute("tabindex", "-1"); el.focus({ preventScroll: true }); };
      if (lenis) { lenis.start(); lenis.scrollTo(y, { duration: 1.2, force: true, lock: true, onComplete: done }); } else { scrollTo(0, y); done(); }
    };
    document.addEventListener("click", click);

    const root = document.documentElement;
    let ctx: gsap.Context | undefined;
    if (!still) {
      root.classList.add("motion");
      document.fonts.ready.then(() => {
        ctx = gsap.context(() => {
          gsap.utils.toArray<HTMLElement>("[data-split]").forEach((h) => {
            SplitText.create(h, {
              type: "lines", mask: "lines", autoSplit: true, linesClass: "ln",
              onSplit: (s) => gsap.from(s.lines, { yPercent: 105, duration: 0.95, ease: "power4.out", stagger: 0.09, scrollTrigger: { trigger: h, start: "top 88%", once: true } }),
            });
          });
          gsap.utils.toArray<HTMLElement>("main > section").forEach((sec) => sec.querySelectorAll<HTMLElement>(".reveal").forEach((el, i) => {
            el.style.transitionDelay = `${i * 90}ms`;
            ScrollTrigger.create({ trigger: sec, start: "top 55%", once: true, onEnter: () => el.classList.add("in") });
          }));
          gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => gsap.fromTo(el, { yPercent: -4, scale: 1.1 }, { yPercent: 4, scale: 1.1, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } }));
          gsap.to(".plate img", { rotation: 200, ease: "none", scrollTrigger: { trigger: "#dining", start: "top bottom", end: "bottom top", scrub: 0.6 } });
          gsap.fromTo(".relief", { rotateX: 4, scale: 0.92 }, { rotateX: 32, scale: 1, ease: "none", scrollTrigger: { trigger: "#arrive", start: "top 85%", end: "top top+=72", scrub: 0.5 } });
          // the closing sunrise opens outwards from the horizon line
          gsap.fromTo(".dawn", { clipPath: "inset(26% 0% 68% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: "#contact", start: "top 80%", end: "top top+=90", scrub: 0.5 } });
          gsap.from(".pin", { scale: 0, duration: 0.5, ease: "back.out(1.6)", stagger: 0.08, scrollTrigger: { trigger: "#arrive", start: "top 25%", once: true } });
          gsap.to(".caustic", { backgroundPosition: "0px 420px, 300px -380px", ease: "none", scrollTrigger: { trigger: "#experiences", start: "top bottom", end: "bottom top", scrub: 0.6 } });
        });
        ScrollTrigger.refresh(); buildSnap();
      });
    }
    let rt = 0;
    const onResize = () => { clearTimeout(rt); rt = window.setTimeout(buildSnap, 250); };
    addEventListener("resize", onResize); addEventListener("load", onResize);
    return () => {
      ctx?.revert(); snap?.destroy(); lenis?.destroy(); gsap.ticker.remove(tick); document.removeEventListener("click", click);
      removeEventListener("resize", onResize); removeEventListener("load", onResize); root.classList.remove("motion");
    };
  }, []);
  return null;
}
