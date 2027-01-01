import { PageHero } from "../components/PageHero";

const insights = [
  {
    id: 1,
    name: 'AI in education',
    description:
      "An in-depth look at how AI is transforming education through Professor Burt De Mill's innovative teaching methods at UC San Diego's Rady School of Business.",
    pdfUrl: '/AIEducationWP.pdf',
  },
  {
    id: 2,
    name: 'COVID-19 financial guide',
    description:
      "A closer look at how COVID-19 reshaped the financial landscape for small businesses in San Diego, and the resources available to support recovery and resilience.",
    pdfUrl: '/financialguideWP.pdf',
  },
  {
    id: 3,
    name: 'Consumer and commercial shifts',
    description:
      'How the pandemic changed consumer behavior and innovation, offering businesses a framework to adapt through informed analysis and recommendations.',
    pdfUrl: '/ConsumerWP.pdf',
  },
];

export default function Insights() {
  return (
    <>
      <PageHero title="Research & insights" image="/insights.JPG" position="center 62%" />
      <section aria-label="Reports" className="mx-auto max-w-7xl px-6 py-10 sm:px-12">
        {insights.map(report => (
          <a key={report.id} href={report.pdfUrl} target="_blank" rel="noopener noreferrer"
            className="group grid items-start gap-5 border-t border-white/25 py-9 md:grid-cols-[1fr_1fr_auto] md:gap-12">
            <h2 className="text-3xl group-hover:underline underline-offset-4">{report.name}</h2>
            <p className="text-lg leading-relaxed text-slate-300">{report.description}</p>
            <span>Read PDF ↗</span>
          </a>
        ))}
      </section>
    </>
  );
}
