import Link from "next/link";
import { HeroSection } from "./components/hero-section";
import { WhatWeDoSection } from "./components/what-we-do-section";
import { StatsSection } from "./components/stats-section";
import { JuniorEnterpriseSection } from "./components/junior-enterprise-section";
import { AlumniSpotlightSection } from "./components/alumni-spotlight-section";
import { PartnersSection } from "./components/partners-section";
import { SponsorsSection } from "./components/sponsors-section";

export default function Page() {
  return (
    <>
      <HeroSection />
      <section aria-label="Client projects" className="mx-auto max-w-7xl px-6 sm:px-12">
        <div className="grid gap-8 border-y border-white/20 py-9 md:grid-cols-[1fr_1fr_auto] md:items-center md:gap-12">
          <div>
            <h2 className="text-xl">Estin &amp; Co</h2>
            <p className="mt-2 text-slate-300">
              We interviewed buyers and procurement officers to estimate the US
              market for radar feedback signs.
            </p>
          </div>
          <div>
            <h2 className="text-xl">ASL Flurry</h2>
            <p className="mt-2 text-slate-300">
              We reorganized shared files in Google Drive and wrote a manual
              for the language learning team’s daily operations.
            </p>
          </div>
          <Link href="/projects" className="py-3 underline underline-offset-8 hover:text-slate-300">
            All projects →
          </Link>
        </div>
      </section>
      <WhatWeDoSection />
      <StatsSection />
      <JuniorEnterpriseSection />
      <AlumniSpotlightSection />
      <PartnersSection />
      <SponsorsSection />
    </>
  );
}
