import Image from "next/image";
import { asset } from "@/lib/asset";
import { Instagram } from "lucide-react";
import { NAV } from "@/lib/config";
import { SOCIALS } from "@/lib/extras";
export function Footer() {
  const socials = SOCIALS.filter((s) => s.url.startsWith("http"));
  return (
    <footer className="bg-[linear-gradient(180deg,#fff,#e6f2ea)] px-5 pb-8 pt-16">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <a href="#home" className="flex items-center gap-3"><Image src={asset("/logo.png")} alt="" width={28} height={45} className="h-10 w-auto" /><span className="text-xl font-extrabold"><span className="grad-text">CAMPUS EXPO</span> <span className="font-light text-teal">2027</span></span></a>
          <p className="mt-3 max-w-xs text-sm text-ink/60">Explore your future at Campus Expo 2027.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-2">{NAV.map((n) => <a key={n.id} href={`#${n.id}`} className="w-fit text-sm font-semibold text-ink/65 hover:text-indigo">{n.label}</a>)}</nav>
        {socials.length > 0 && <div><p className="font-bold">Stay in The Loop</p><div className="mt-3 flex gap-3">{socials.map((s) => <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="rounded-full bg-white p-3 ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:text-indigo"><Instagram size={20} /></a>)}</div></div>}
      </div>
      <p className="mt-12 border-t border-ink/10 pt-6 text-center text-sm text-ink/50">© 2027 Campus Expo. All rights reserved.</p>
    </footer>
  );
}
