"use client";

import Link from "next/link";
import { useState } from 'react';
import { PageHero } from "../components/PageHero";

const CATEGORIES = ["All", "Strategy", "Tech & Product"] as const;

const pastProjects = [
  {
    name: 'ASL Flurry',
    service: 'Internal Operations',
    category: 'Tech & Product',
    description: "We reorganized the language learning team’s Google Drive and wrote a manual for its day-to-day operations.",
  },
  {
    name: 'Estin & Co',
    service: 'Business Strategy',
    category: 'Strategy',
    description: "Over four weeks, we interviewed buyers and procurement officers to estimate the US market for radar feedback signs and identify purchasing trends.",
  },
  {
    name: 'Digital Pool',
    service: 'Marketing Strategy',
    category: 'Strategy',
    description: "We compared competitors and marketing channels, developed customer personas and recommended ways to reach billiards players on social media.",
  },
  {
    name: 'Medcrypt',
    service: 'Medical Device Security',
    category: 'Tech & Product',
    description: "We surveyed medical device manufacturers about how they viewed Medcrypt and its position in healthcare cybersecurity.",
  },
  {
    name: 'Wild Genomics',
    service: 'Product Market Fit Analysis',
    category: 'Tech & Product',
    description: "We studied the pest monitoring market and designed surveys to test customer needs for early infestation detection.",
  },
  {
    name: 'Marnova',
    service: 'Consumer Engagement',
    category: 'Strategy',
    description: "We compared marine restoration projects to estimate costs for fishery enhancement, sargassum mitigation and carbon removal.",
  }
];

export default function Projects() {
  const [active, setActive] = useState<(typeof CATEGORIES)[number]>("All");
  const visible = pastProjects.filter(project => active === "All" || project.category === active);

  return (
    <>
      <PageHero title="Client projects" image="/projects1.JPEG" />
      <section className="mx-auto max-w-7xl px-6 py-10 sm:px-12">
        <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap items-center gap-2">
          {CATEGORIES.map(category => (
            <button key={category} aria-pressed={category === active} onClick={() => setActive(category)}
              className="cursor-pointer rounded-full border border-white/30 px-4 py-3 hover:border-white aria-pressed:bg-white aria-pressed:text-background">
              {category}
            </button>
          ))}
          <span role="status" className="ml-auto text-slate-300">{visible.length} projects</span>
        </div>
        {visible.map(project => (
          <article key={project.name} className="grid gap-4 border-t border-white/20 py-8 md:grid-cols-[2fr_3fr]">
            <div>
              <h2 className="text-3xl">{project.name}</h2>
              <p className="mt-2 text-slate-300">{project.service}</p>
            </div>
            <p className="max-w-2xl text-lg leading-relaxed">{project.description}</p>
          </article>
        ))}
        <Link href="/contact" className="inline-block py-5 text-xl underline underline-offset-8">Discuss a project →</Link>
      </section>
    </>
  );
}
