import Link from "next/link";

export function WhatWeDoSection() {
  return (
    <section id="services" className="mx-auto grid max-w-7xl gap-6 px-6 py-14 sm:px-12 md:grid-cols-2">
      <h2 className="text-4xl">Working with Lumnus</h2>
      <div className="text-lg">
        <p className="mb-5 leading-relaxed text-slate-300">
          Bring us a question about your market, customers or operations. We’ll agree on a scope and price with you before work begins and share progress each week.
        </p>
        <Link className="underline underline-offset-8" href="/services">Explore services →</Link>
      </div>
    </section>
  );
}
