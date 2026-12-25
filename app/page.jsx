import Link from "next/link";
import site from "@/data/site.json";

function Stat({ value, label }) {
  return (
    <div className="flex flex-col">
      <span className="text-xl font-bold text-ink">{value}</span>
      <span className="text-xs text-ink-faint">{label}</span>
    </div>
  );
}

function DashboardCard({ card }) {
  return (
    <Link
      href={card.href}
      className="card group flex flex-col gap-4 p-6 transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md"
    >
      <p className="eyebrow">{card.source}</p>
      <h2 className="text-lg font-semibold text-ink">{card.title}</h2>
      <p className="text-sm leading-relaxed text-ink-soft">{card.description}</p>

      {card.stats ? (
        <div className="mt-1 flex flex-wrap gap-6">
          {card.stats.map((s, i) => (
            <Stat key={i} value={s.value} label={s.label} />
          ))}
        </div>
      ) : null}

      {card.items ? (
        <ul className="mt-1 space-y-3">
          {card.items.map((it, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-ink-soft">
              <span className="badge-num h-8 w-8 flex-none rounded-lg text-xs">
                {it.n}
              </span>
              <span>
                <span className="font-medium text-ink">{it.name}</span>
                <span className="pill-solid ml-2 py-0.5">{it.status}</span>
                <span className="block text-xs text-ink-faint">{it.tagline}</span>
              </span>
            </li>
          ))}
        </ul>
      ) : null}

      {card.chips ? (
        <div className="flex flex-wrap gap-2">
          {card.chips.map((c, i) => (
            <span
              key={i}
              className="pill border-brand-100 bg-brand-50 text-brand-700"
            >
              {c}
            </span>
          ))}
        </div>
      ) : null}

      <span className="btn-primary-sm mt-auto w-fit">
        {card.cta} <span aria-hidden>→</span>
      </span>
    </Link>
  );
}

export default function DashboardPage() {
  const { dashboard } = site;
  return (
    <>
      <section>
        <div className="container-page py-12 sm:py-16">
          <p className="eyebrow">{dashboard.eyebrow}</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {dashboard.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-soft">
            {dashboard.intro}
          </p>
        </div>
      </section>

      <div className="container-page py-10">
        <section className="mb-6 rounded-2xl bg-gradient-to-r from-brand-900 via-brand-800 to-brand-600 p-6 text-white">
          <p className="text-xs font-semibold text-accent">
            Announced {site.partner.announced}
          </p>
          <h2 className="mt-1 text-xl font-bold">{site.partner.headline}</h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-brand-50">
            {site.partner.body}
          </p>
          <a
            href={site.partner.href}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-1 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-ink hover:bg-accent-600"
          >
            {site.partner.cta} <span aria-hidden>↗</span>
          </a>
        </section>

        <div className="grid gap-6 md:grid-cols-2">
          {dashboard.cards.map((card, i) => (
            <DashboardCard key={i} card={card} />
          ))}
        </div>

        <a
          href={dashboard.resource.href}
          target="_blank"
          rel="noreferrer"
          className="card mt-6 flex flex-col gap-2 p-6 transition hover:border-brand-200 hover:shadow-md"
        >
          <p className="eyebrow">{dashboard.resource.source}</p>
          <h2 className="text-lg font-semibold text-ink">
            {dashboard.resource.title}
          </h2>
          <p className="text-sm leading-relaxed text-ink-soft">
            {dashboard.resource.description}
          </p>
          <span className="btn-primary-sm mt-1 w-fit">
            {dashboard.resource.cta} <span aria-hidden>↗</span>
          </span>
        </a>

        <div className="mt-10 rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="text-sm font-semibold text-ink">Latest sweep</h3>
          <p className="mt-1 text-sm text-ink-soft">{dashboard.latestSweep}</p>
        </div>
      </div>
    </>
  );
}
