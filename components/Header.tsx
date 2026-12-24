"use client";
import Image from "next/image";
import { asset } from "@/lib/asset";
import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { NAV, TICKETING_PAGE_URL, link } from "@/lib/config";

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    NAV.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el); });
    let last = window.scrollY;
    const onScroll = () => { const y = window.scrollY; setHidden(y > last && y > 80); last = y; }; // turun = sembunyi, naik = muncul
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);
  const hide = hidden && !open;
  return (
    <header className={`fixed inset-x-0 top-3 z-50 px-3 transition-transform duration-300 ${hide ? "-translate-y-[150%]" : ""}`}>
      <div className="mx-auto max-w-5xl rounded-[1.75rem] bg-white/85 shadow-[0_8px_30px_-10px_rgba(20,23,58,.25)] ring-1 ring-black/5 backdrop-blur-lg">
        <div className="flex h-14 items-center justify-between pl-5 pr-2.5">
          <a href="#home" className="flex items-center gap-2.5" aria-label="Campus Expo 2027">
            <Image src={asset("/logo.png")} alt="" width={24} height={39} className="h-8 w-auto" priority />
            <span className="text-base font-extrabold leading-none tracking-tight"><span className="grad-text">CAMPUS EXPO</span> <span className="font-light text-teal">2027</span></span>
          </a>
          <nav className="hidden gap-1 md:flex" aria-label="Utama">
            {NAV.map((n) => <a key={n.id} href={`#${n.id}`} aria-current={active === n.id ? "page" : undefined}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${active === n.id ? "text-indigo" : "text-ink/65 hover:text-ink"}`}>{n.label}</a>)}
          </nav>
          <div className="flex items-center gap-2">
            <a href={link(TICKETING_PAGE_URL)} target="_blank" rel="noopener noreferrer" className="brand-grad hidden items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-bold text-white transition hover:brightness-110 sm:inline-flex">Get Ticket <ArrowRight size={15} /></a>
            <button className="rounded-full p-2.5 ring-1 ring-ink/15 md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? <X size={20} /> : <Menu size={20} />}</button>
          </div>
        </div>
        {open && <nav className="flex flex-col gap-1 px-3 pb-3 md:hidden" aria-label="Menu seluler">
          {NAV.map((n) => <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)} className={`rounded-xl px-4 py-3 font-semibold ${active === n.id ? "bg-indigo text-white" : "hover:bg-ink/5"}`}>{n.label}</a>)}
        </nav>}
      </div>
    </header>
  );
}
