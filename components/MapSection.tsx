import { ArrowRight } from "lucide-react";
import { MAP_PAGE_URL, link } from "@/lib/config";
import { Reveal } from "./Reveal";
export function MapSection() {
  return (
    <section id="map" className="mx-auto max-w-4xl px-5 py-28 text-center">
      <Reveal>
        <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">EXPLORE <span className="grad-text">THE MAP</span></h2>
      </Reveal>
      <Reveal delay={120}>
        <p className="mx-auto mt-5 max-w-md text-lg text-ink/70">Find your way and explore every booth at Campus Expo 2027.</p>
      </Reveal>
      <Reveal delay={240}>
        <a href={link(MAP_PAGE_URL)} target="_blank" rel="noopener noreferrer" className="btn mt-10">EXPLORE MAP <ArrowRight size={18} /></a>
      </Reveal>
    </section>
  );
}
