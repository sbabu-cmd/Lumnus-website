export function StatsSection() {
  return (
    <section aria-label="Lumnus in numbers" className="bg-surface">
      <dl className="mx-auto grid max-w-7xl gap-8 px-6 py-12 sm:grid-cols-3 sm:px-12">
        {[["Active members", "56+"], ["Academic majors", "17"], ["Client value delivered", "$15K+"]].map(([label, value]) => (
          <div key={label} className="flex flex-col-reverse gap-2">
            <dt className="text-lg text-slate-300">{label}</dt>
            <dd className="text-5xl tracking-tight">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
