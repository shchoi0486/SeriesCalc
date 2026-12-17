import { TAX_TOOLS } from '@/data/taxTools';

/**
 * Tax software comparison slot shown under the 1099 calculator.
 * Links come from `TAX_TOOLS` (env-overridable), so affiliate URLs can be dropped in
 * without touching the markup.
 */
export default function TaxToolPicks({ heading }: { heading?: string }) {
  return (
    <section className="my-8" aria-labelledby="tax-tools-heading">
      <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="tax-tools-heading" className="text-xl font-bold">
          {heading ?? 'Software that handles 1099 returns'}
        </h2>
        <span className="text-xs uppercase tracking-wide text-muted-foreground">Sponsored</span>
      </div>
      <p className="mb-4 text-sm text-muted-foreground">
        Filing a Schedule C and Schedule SE by hand is where most first-year freelancers lose money. These
        tools do the arithmetic for you — pick by how much guidance you want, not by the sticker price.
      </p>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {TAX_TOOLS.map((tool) => (
          <article
            key={tool.slug}
            className="flex min-w-0 flex-col rounded-xl border border-border bg-card p-4"
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-base font-semibold leading-tight">{tool.name}</h3>
              {tool.badge ? (
                <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">
                  {tool.badge}
                </span>
              ) : null}
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{tool.bestFor}</p>
            <ul className="mt-3 space-y-1.5 text-sm">
              {tool.features.map((f) => (
                <li key={f} className="flex gap-2">
                  <span aria-hidden className="mt-[2px] text-primary">
                    ✓
                  </span>
                  <span className="min-w-0">{f}</span>
                </li>
              ))}
            </ul>
            <a
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              Check current pricing →
              <span className="sr-only"> (opens {tool.name} in a new tab)</span>
            </a>
          </article>
        ))}
      </div>

      <p className="mt-3 text-xs text-muted-foreground">
        SeriesCalc may earn a commission if you sign up through these links; the price you pay does not
        change. Prices and features are set by each provider and change every tax season — always confirm on
        the provider’s site before filing.
      </p>
    </section>
  );
}
