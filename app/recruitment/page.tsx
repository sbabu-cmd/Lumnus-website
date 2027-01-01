import Link from "next/link";
import Image from "next/image";
import team from "./team.png";

export default function Recruitment() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl items-center gap-7 pt-24 sm:pt-32 lg:grid-cols-[2fr_3fr] lg:gap-10 lg:px-12">
        <Image
          src={team}
          alt="Lumnus team members posing together on a terrace at night"
          priority
          sizes="(min-width: 1280px) 686px, (min-width: 1024px) 55vw, 100vw"
          className="w-full lg:order-last"
        />
        <div className="px-6 text-lg leading-relaxed text-slate-100 sm:px-12 lg:px-0">
          <h1 className="mb-5 text-[clamp(2.6rem,5.2vw,4.5rem)] leading-tight tracking-tight">Join Lumnus</h1>
          <p>Recruitment starts in spring 2027. Fill out the interest form to receive updates about applying.</p>
          <a href="https://docs.google.com/forms/d/e/1FAIpQLSdvqo5TfS14-LYCSvGX5HmuVMUBd70zS2a95IoFNtysw8MnzA/viewform" target="_blank" rel="noopener noreferrer" className="mt-6 inline-block rounded-full bg-brand px-4 sm:px-6 py-3 text-base font-medium text-background">
          Spring 2027 interest form ↗
        </a>
        </div>
      </section>
      <nav aria-label="Explore Lumnus" className="mx-auto grid max-w-7xl gap-6 px-6 py-12 text-2xl sm:grid-cols-2 sm:px-12">
        <Link className="border-t border-white/25 py-5 hover:underline" href="/about">Meet the team →</Link>
        <Link className="border-t border-white/25 py-5 hover:underline" href="/projects">Explore client projects →</Link>
      </nav>
    </>
  );
}
