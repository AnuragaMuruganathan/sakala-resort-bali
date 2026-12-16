"use client";
import { useEffect, useState } from "react";
import { BOOK, NAV } from "@/lib/data";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [cur, setCur] = useState("");
  useEffect(() => {
    const els = NAV.map(([, h]) => document.querySelector(h)).filter(Boolean) as Element[];
    const top = document.querySelector("#top");
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setCur("#" + e.target.id)), { rootMargin: "-50% 0px -49% 0px" });
    [...document.querySelectorAll("main > section")].forEach((e) => io.observe(e));
    void els; void top;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => { io.disconnect(); removeEventListener("keydown", esc); };
  }, []);
  useEffect(() => { document.documentElement.classList.toggle("menu-open", open); }, [open]);
  const on = (h: string) => cur === h || (h === "#dining" && cur === "#evenings");
  return (
    <header className="head">
      <a href="#top" className="logo" aria-label="The Sakala Resort Bali, back to top" onClick={() => setOpen(false)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/logo.webp" width={640} height={114} alt="The Sakala Resort Bali" />
      </a>
      <nav id="nav" aria-label="Main" data-open={open}>
        {NAV.map(([t, h]) => (
          <a key={h} href={h} aria-current={on(h) ? "true" : undefined} onClick={() => setOpen(false)}>{t}</a>
        ))}
        <a className="nav-contact" href="#contact" aria-current={cur === "#contact" ? "true" : undefined} onClick={() => setOpen(false)}>Contact</a>
      </nav>
      <a className="btn gold book" href={BOOK} target="_blank" rel="noopener">Book<span className="wide">&nbsp;your stay</span></a>
      <button className="burger" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
    </header>
  );
}
