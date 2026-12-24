import { TIMELINE } from "@/lib/config";
import { Reveal } from "./Reveal";
export function Timeline() {
  return (
    <section id="timeline" className="bg-[linear-gradient(180deg,#fff,#eaf4ee_50%,#fff)] px-5 py-28 text-center">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl"><span className="grad-text">EVENT</span> TIMELINE</h2>
          <p className="mt-3 text-lg text-ink/65">Explore every moment of Campus Expo 2027.</p>
          <p className="mt-3 inline-block rounded-full bg-sunset/15 px-3 py-1 text-xs font-bold text-ember">DATA SEMENTARA — belum jadwal resmi</p>
        </Reveal>
        <ol className="relative mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4 lg:before:absolute lg:before:left-[10%] lg:before:right-[10%] lg:before:top-2 lg:before:h-px lg:before:bg-indigo/25">
          {TIMELINE.map((t, i) => (
            <li key={t.title} className="relative">
              <Reveal delay={i * 80}>
                <span className="brand-grad relative mx-auto mb-5 block h-4 w-4 rounded-full ring-4 ring-white" />
                <p className="text-xl font-extrabold">{t.title}</p>
                <p className="mt-1 text-2xl font-light tabular-nums text-indigo">{t.time}</p>
                <p className="mt-1 text-sm text-ink/55">{t.desc}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
