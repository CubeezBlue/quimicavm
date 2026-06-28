import { createFileRoute, Link } from "@tanstack/react-router";
import { categories } from "@/data/products";
import { priceLists } from "@/data/site";

export const Route = createFileRoute("/productos/")({
  component: ProductosIndex,
});

function ProductosIndex() {
  return (
    <div className="space-y-10">
      <section className="rounded-3xl border border-[var(--color-border)] bg-white p-6 shadow-sm md:p-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-aqua-deep)]">
              Listas de precios
            </p>
            <h2 className="mt-1 text-xl font-bold tracking-tight text-foreground md:text-2xl">
              Descargá nuestras listas mayoristas
            </h2>
          </div>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {priceLists.map((p) => (
            <a
              key={p.title}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-mint)]/30 p-4 transition-colors hover:border-[var(--color-aqua-deep)] hover:bg-[var(--color-mint)]/60"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-aqua-deep)] text-white">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3M4 6h16M4 6a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V8a2 2 0 00-2-2" />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-foreground">{p.title}</span>
                  <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                    PDF
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground">{p.description}</p>
                <p className="mt-1 text-[11px] text-muted-foreground/80">Actualizada: {p.updated}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <div className="grid gap-6 sm:grid-cols-2">

      {categories.map((c, i) => (
        <Link
          key={c.slug}
          to="/productos/$category"
          params={{ category: c.slug }}
          className="group relative flex flex-col overflow-hidden rounded-3xl border border-[var(--color-border)] bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
        >
          <div className="aspect-[16/10] overflow-hidden bg-[var(--color-mint)]/40">
            <img
              src={c.image}
              alt={c.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-start justify-between gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-mint)] text-[var(--color-aqua-deep)] transition-colors group-hover:bg-[var(--color-aqua-deep)] group-hover:text-white">
                <span className="font-display text-sm font-bold">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <span className="text-xs text-muted-foreground whitespace-nowrap">
                {c.products.length} productos
              </span>
            </div>
            <h2 className="mt-4 text-lg font-bold leading-snug tracking-tight text-foreground">
              {c.name}
            </h2>
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
              {c.short}
            </p>
            <span className="mt-4 inline-flex items-center text-sm font-bold text-[var(--color-aqua-deep)]">
              Ver listado
              <svg
                className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </div>
        </Link>
      ))}
      </div>
    </div>
  );
}


