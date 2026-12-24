import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";
export function Hero() {
  return (
    <section id="home" className="mesh relative flex min-h-dvh items-center justify-center overflow-x-clip px-5 pb-16 pt-28 text-center">
      <div>
        <Reveal>
          <h1 className="text-[clamp(2.6rem,9vw,7rem)] font-extrabold leading-none tracking-tighter">
            <span className="grad-text inline-block pb-[.12em]">CAMPUS EXPO</span><br />
            <span className="inline-block pb-[.12em] font-extralight text-sky">2027</span>
          </h1>
        </Reveal>
        <Reveal delay={150}><p className="mt-5 text-2xl font-bold tracking-tight text-indigo sm:text-3xl">Explore Your Future</p></Reveal>
        <Reveal delay={300}><a href="#about" className="btn mt-8">Explore More <ArrowRight size={18} /></a></Reveal>
      </div>
    </section>
  );
}
