import { ArrowRight } from "lucide-react";
import { TICKETING_PAGE_URL, link } from "@/lib/config";
import { Reveal } from "./Reveal";
export function Ticket() {
  return (
    <section id="ticket" className="mesh px-5 py-28">
      <Reveal className="mx-auto max-w-4xl">
        <div className="ticket flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_30px_80px_-30px_rgba(57,44,221,.5)] md:flex-row">
          <div className="flex-1 p-8 sm:p-12">
                        <Reveal delay={200}><h2 className="text-4xl font-extrabold leading-[.95] tracking-tight sm:text-6xl">YOUR JOURNEY <span className="grad-text">STARTS HERE</span></h2></Reveal>
            <Reveal delay={300}><p className="mt-5 text-lg text-ink/70">Get ready to explore your future at Campus Expo 2027.</p></Reveal>
            <Reveal delay={400}><a href={link(TICKETING_PAGE_URL)} target="_blank" rel="noopener noreferrer" className="btn mt-8">GET YOUR TICKET <ArrowRight size={18} /></a></Reveal>
          </div>
          <div className="brand-grad relative flex items-center justify-center border-t-2 border-dashed border-white/60 p-8 md:w-56 md:border-l-2 md:border-t-0" aria-hidden>
            <div className="barcode h-24 w-44 md:h-56 md:w-24" />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
