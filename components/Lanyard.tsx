"use client";
import Image from "next/image";
import { asset } from "@/lib/asset";
import { useEffect, useRef } from "react";
import { LANYARD_SRC } from "@/lib/extras";

const L = 130; // panjang tali saat diam (px)
export function Lanyard() {
  const card = useRef<HTMLDivElement>(null), rope = useRef<SVGLineElement>(null);
  const s = useRef({ x: 0, y: 0, vx: 0, vy: 0, drag: false, ox: 0, oy: 0, raf: 0 });
  const paint = () => {
    const { x, y } = s.current;
    if (card.current) card.current.style.transform = `translate(${x}px,${y}px) rotate(${x / 6}deg)`;
    rope.current?.setAttribute("x2", String(130 + x)); rope.current?.setAttribute("y2", String(L + y));
  };
  const tick = () => {
    const t = s.current;
    if (!t.drag) { t.vx += -t.x * 0.08; t.vy += -t.y * 0.08; t.vx *= 0.92; t.vy *= 0.92; t.x += t.vx; t.y += t.vy; }
    paint();
    if (t.drag || Math.abs(t.x) + Math.abs(t.y) + Math.abs(t.vx) + Math.abs(t.vy) > 0.05) t.raf = requestAnimationFrame(tick);
    else { t.x = t.y = 0; paint(); }
  };
  useEffect(() => {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) { s.current.vx = 6; tick(); } // pancingan awal
    return () => cancelAnimationFrame(s.current.raf);
  }, []); // eslint-disable-line
  const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
  return (
    <div className="relative mx-auto h-[28rem] w-[260px] select-none" aria-label="Lanyard interaktif — tarik kartunya">
      <svg className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
        <line x1="130" y1="-200" x2="130" y2={L} ref={rope} stroke="#FA4B35" strokeWidth="6" strokeLinecap="round" />
      </svg>
      <div ref={card} className="absolute left-1/2 -ml-[80px] w-[160px] origin-top cursor-grab touch-none active:cursor-grabbing" style={{ top: L }}
        onPointerDown={(e) => { const t = s.current; t.drag = true; t.ox = e.clientX - t.x; t.oy = e.clientY - t.y; e.currentTarget.setPointerCapture(e.pointerId); cancelAnimationFrame(t.raf); tick(); }}
        onPointerMove={(e) => { const t = s.current; if (!t.drag) return; t.x = clamp(e.clientX - t.ox, -110, 110); t.y = clamp(e.clientY - t.oy, -20, 110); }}
        onPointerUp={() => { s.current.drag = false; cancelAnimationFrame(s.current.raf); tick(); }}>
        {LANYARD_SRC ? <img src={LANYARD_SRC} alt="" draggable={false} className="w-full drop-shadow-xl" /> : (
          <div className="brand-grad flex h-52 flex-col items-center justify-center gap-2 rounded-3xl p-4 text-center text-white shadow-2xl ring-4 ring-white/60">
            <span className="h-3 w-14 rounded-full bg-white/70" />
            <Image src={asset("/logo.png")} alt="" width={50} height={80} draggable={false} className="h-20 w-auto rounded-xl bg-white/90 p-2" />
            <p className="text-base font-extrabold leading-tight">CAMPUS EXPO<br /><span className="font-light">2027</span></p>
          </div>
        )}
      </div>
    </div>
  );
}
