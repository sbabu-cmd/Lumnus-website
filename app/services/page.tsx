import Link from "next/link";
import Image from "next/image";
import { PageHero } from "../components/PageHero";
import { TestimonialsSection } from "../components/testimonials-section";

export default function Services() {
  const pastClients = [
    'ASL Flurry',
    'Automind',
    'BRG Energies',
    'Describe',
    'Digital Pool',
    'Estin & Co',
    'Elit Group',
    'Marnova',
    'MedCrypt',
    'MyGrow',
    'NanoMood',
    'Nara Financial Literacy',
    'Papillon Theraputics',
    "Skill Tree",
    "Wild Genomics",
    "ZeroN"
  ];

  const services = [
    {
      title: 'Industry Research',
      image: '/services/industry-research.webp',
      summary: 'Market sizing, risk assessment, and consumer insights.',
      items: [
        'Risk Assessment',
        'Primary/Secondary Research',
        'Consumer Surveys',
        'Market Reports',
        'Industry Overviews'
      ]
    },
    {
      title: 'Business Development',
      image: '/services/business-development.webp',
      summary: 'Pricing, revenue modeling, and go-to-market execution.',
      items: [
        'Pricing Strategy',
        'Revenue Modeling',
        'Product Development',
        'Sales Strategy',
        'Cost Estimation Modeling'
      ]
    },
    {
      title: 'Business Strategy',
      image: '/services/business-strategy.webp',
      summary: 'Business models, competitive intelligence, and growth planning.',
      items: [
        'Business Model Development',
        'Go-to-Market Strategy',
        'Competitive Intelligence',
        'Growth Strategy'
      ]
    },
    {
      title: 'Social Media & Marketing',
      image: '/services/social-media-marketing.webp',
      summary: 'Brand development and marketing strategy.',
      items: [
        'Brand Development',
        'Marketing Strategy',
        'Social Media Strategy',
        'Graphic Design'
      ]
    },
    {
      title: 'Technology',
      image: '/services/technology.webp',
      summary: 'Data analytics, visualization, and website development.',
      items: [
        'Data and Business Analytics',
        'Data Visualization',
        'Business Intelligence',
        'Data Strategy Development',
        'Website Development'
      ]
    }
  ];

  return (
    <>
      <PageHero title="Consulting services" image="/Services-hero.JPEG" position="center 67%" />
      <section aria-label="Services" className="mx-auto max-w-7xl px-6 py-10 sm:px-12">
        {services.map(service => (
          <details key={service.title} className="group border-t border-white/20">
            <summary className="flex cursor-pointer list-none items-center gap-5 py-6 sm:gap-9">
              <Image src={service.image} alt="" width={144} height={100} className="hidden h-24 rounded-md object-cover sm:block" />
              <span className="flex-1">
                <span className="block text-2xl sm:text-3xl">{service.title}</span>
                <span className="mt-2 block text-slate-300">{service.summary}</span>
              </span>
              <span aria-hidden="true" className="text-3xl group-open:rotate-45">+</span>
            </summary>
            <ul className="grid list-disc gap-2 pb-8 pl-5 marker:text-slate-400 sm:ml-[180px] md:grid-cols-2">
              {service.items.map(item => <li key={item}>{item}</li>)}
            </ul>
          </details>
        ))}
      </section>
      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-6 py-14 sm:px-12">
          <h2 className="text-3xl">How a project starts</h2>
          <p className="my-6 max-w-2xl text-lg leading-relaxed text-slate-200">
            Tell us what decision you need to make. We’ll discuss the scope, propose a plan and review pricing with you.
            Once work starts, we’ll send a progress report each week.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/contact" className="rounded-full bg-brand px-6 py-3 text-background">Discuss a project</Link>
            <Link href="/projects" className="underline underline-offset-4">See client projects →</Link>
          </div>
        </div>
      </section>
      <TestimonialsSection />

      {/* Past Clients Section */}
      <section className="pt-6 pb-16 px-8 bg-surface">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-foreground text-center text-3xl md:text-4xl mb-10">
            Past Clients
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {pastClients.map((client, index) => (
              <div
                key={client}
                className={`flex items-center justify-center text-center py-8 px-4 rounded-xl border border-border-subtle transition-all duration-300 hover:border-brand/40 ${
                  index % 2 === 0 ? "bg-surface-soft" : "bg-white/[0.03]"
                }`}
              >
                <div className="text-lg font-semibold text-text-secondary">{client}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
