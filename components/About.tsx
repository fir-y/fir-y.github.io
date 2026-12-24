import Image from "next/image";
import { asset } from "@/lib/asset";
import { Reveal } from "./Reveal";
export function About() {
  return (
    <section id="about" className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-28 md:grid-cols-2">
      <Reveal className="relative mx-auto">
        <div className="absolute inset-0 -z-10 scale-125 rounded-full bg-[radial-gradient(circle,#f57ab366,#7aa8da33_55%,transparent_70%)] blur-2xl" />
        <Image src={asset("/logo.png")} alt="Logo Campus Expo 2027" width={320} height={514} className="h-auto w-56 animate-float md:w-72" />
      </Reveal>
      <Reveal delay={120}>
        <h2 className="text-4xl font-extrabold leading-none tracking-tight sm:text-5xl"><span className="grad-text">ABOUT</span><br />CAMPUS EXPO <span className="font-light text-sunset">2027</span></h2>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/70">Kenali berbagai perguruan tinggi, program studi, dan kehidupan kampus — semua dalam satu tempat, untuk langkah pertamamu menuju pendidikan tinggi.</p>
      </Reveal>
    </section>
  );
}
