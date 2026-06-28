import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { categories, getCategory, type Category } from "@/data/products";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export const Route = createFileRoute("/productos/$category")({
  loader: ({ params }): { category: Category } => {
    const category = getCategory(params.category);
    if (!category) throw notFound();
    return { category };
  },
  head: ({ loaderData }) => {
    const c = loaderData?.category;
    return {
      meta: c
        ? [
            { title: `${c.name} — Química VM` },
            { name: "description", content: c.short },
            { property: "og:title", content: `${c.name} — Química VM` },
            { property: "og:description", content: c.short },
          ]
        : [],
    };
  },
  notFoundComponent: () => (
    <div className="rounded-3xl border border-[var(--color-border)] bg-white p-10 text-center shadow-sm">
      <h2 className="text-xl font-semibold tracking-tight">Categoría no encontrada</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Probá con alguna del menú lateral.
      </p>
      <Link
        to="/productos"
        className="mt-6 inline-flex rounded-xl bg-[var(--color-aqua-deep)] px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
      >
        Ver todas
      </Link>
    </div>
  ),
  component: CategoryView,
});

function CategoryView() {
  const { category } = Route.useLoaderData();
  const idx = categories.findIndex((c) => c.slug === category.slug);

  return (
    <article>
      <header
        className="rounded-3xl border border-[var(--color-border)] p-8 md:p-10"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.96 0.05 175) 0%, #ffffff 70%, oklch(0.92 0.08 195 / 0.5) 100%)",
        }}
      >
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-aqua-deep)] text-sm font-bold text-white font-display">
            {String(idx + 1).padStart(2, "0")}
          </span>
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--color-aqua-deep)]">
            Categoría
          </span>
        </div>
        <h2 className="mt-5 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          {category.name}
        </h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
          {category.description}
        </p>
        <div className="mt-6">
          <WhatsAppButton
            message={`Hola Química VM, quería consultar por la línea ${category.name}.`}
            label="Consultar por esta línea"
          />
        </div>
      </header>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {category.products.map((p: Category["products"][number], i: number) => (
          <li
            key={i}
            className="flex flex-col gap-3 rounded-2xl border border-[var(--color-border)] bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-semibold leading-snug text-foreground">{p.name}</h3>
              <span className="font-display text-xs font-bold text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            {p.sizes && (
              <div className="flex flex-wrap gap-1.5">
                {p.sizes.map((s: string) => (
                  <span
                    key={s}
                    className="rounded-full bg-[var(--color-mint)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--color-aqua-deep)]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            )}
            {p.variants && (
              <p className="text-xs leading-relaxed text-muted-foreground">
                <span className="font-semibold text-foreground">Variantes: </span>
                {p.variants.join(" · ")}
              </p>
            )}
          </li>
        ))}
      </ul>

      <CategoryNav slug={category.slug} />
    </article>
  );
}

function CategoryNav({ slug }: { slug: string }) {
  const idx = categories.findIndex((c) => c.slug === slug);
  const prev = categories[(idx - 1 + categories.length) % categories.length];
  const next = categories[(idx + 1) % categories.length];
  return (
    <div className="mt-10 flex flex-col gap-3 sm:flex-row">
      <Link
        to="/productos/$category"
        params={{ category: prev.slug }}
        className="flex-1 rounded-2xl border border-[var(--color-border)] bg-white px-6 py-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
      >
        <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
          ← Anterior
        </div>
        <div className="mt-1 font-semibold text-foreground">{prev.name}</div>
      </Link>
      <Link
        to="/productos/$category"
        params={{ category: next.slug }}
        className="flex-1 rounded-2xl border border-[var(--color-border)] bg-white px-6 py-4 text-right shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
      >
        <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
          Siguiente →
        </div>
        <div className="mt-1 font-semibold text-foreground">{next.name}</div>
      </Link>
    </div>
  );
}
