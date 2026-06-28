import { createFileRoute, Link } from "@tanstack/react-router";
import { categories } from "@/data/products";

export const Route = createFileRoute("/productos/")({
  component: ProductosIndex,
});

function ProductosIndex() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {categories.map((c, i) => (
        <Link
          key={c.slug}
          to="/productos/$category"
          params={{ category: c.slug }}
          className="group relative rounded-3xl border border-[var(--color-border)] bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-mint)] text-[var(--color-aqua-deep)] transition-colors group-hover:bg-[var(--color-aqua-deep)] group-hover:text-white">
              <span className="font-display text-sm font-bold">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <span className="text-xs text-muted-foreground whitespace-nowrap">
              {c.products.length} productos
            </span>
          </div>
          <h2 className="mt-5 text-lg font-bold leading-snug tracking-tight text-foreground">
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
        </Link>
      ))}
    </div>
  );
}
