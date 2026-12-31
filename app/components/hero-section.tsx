import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <section id="home" className="relative isolate flex min-h-[78svh] items-end">
      <Image
        src="/gallery/full-cohort-group.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/75 to-background/15" />
      <div className="mx-auto w-full max-w-7xl px-6 pt-36 pb-12 sm:px-12 sm:pb-20">
        <h1 className="text-[clamp(2.6rem,7vw,6.8rem)] leading-none tracking-[-0.055em]">
          Lumnus Consulting
        </h1>
        <p className="mt-6 max-w-xl text-xl leading-relaxed text-slate-100 sm:text-2xl">
          We’re a student consulting team at UC San Diego. We research markets,
          evaluate business strategies and build tools for clients.
        </p>
        <div className="mt-8 flex flex-wrap gap-3 font-medium">
          <Link href="/contact" className="rounded-full bg-brand px-6 py-3 text-brand-foreground hover:bg-white">
            Discuss a project
          </Link>
          <Link href="/recruitment" className="rounded-full border border-white/60 px-6 py-3 hover:bg-white/10">
            Join the team
          </Link>
        </div>
      </div>
    </section>
  );
}
