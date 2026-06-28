import { createFileRoute, Outlet, Link, useLocation } from "@tanstack/react-router";
import { categories } from "@/data/products";
import { PageHero } from "@/components/PageHero";
import productosHero from "@/assets/hero-productos.jpg";

export const Route = createFileRoute("/productos")({
  head: () => ({
    meta: [
      { title: "Productos — Química VM" },
      {
        name: "description",
        content:
          "Catálogo completo de Química VM: 11 líneas de productos químicos de limpieza, desde detergentes hasta productos para pileta y línea automotor.",
      },
      { property: "og:title", content: "Catálogo de productos — Química VM" },
      {
        property: "og:description",
        content: "11 líneas de productos químicos de limpieza con todas sus presentaciones.",
      },
    ],
  }),
  component: ProductosLayout,
});

function ProductosLayout() {
  const { pathname } = useLocation();
  return (
    <>
      <PageHero
        eyebrow="Catálogo"
        title="Nuestros"
        accent="productos."
        description="Elegí una categoría para ver el listado completo con presentaciones y variantes."
        image={{ src: productosHero, alt: "Productos Química VM en sucursal" }}
        imageMode="background"
      />


      <section className="py-16 md:py-20" style={{ background: "oklch(0.985 0.012 185)" }}>
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <nav className="rounded-3xl border border-[var(--color-border)] bg-white p-3 shadow-sm">
                <Link
                  to="/productos"
                  className="block rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors"
                  activeOptions={{ exact: true }}
                  activeProps={{
                    className:
                      "block rounded-xl px-4 py-2.5 text-sm font-semibold bg-[var(--color-mint)] text-[var(--color-aqua-deep)]",
                  }}
                >
                  Todas las categorías
                </Link>
                <div className="my-2 h-px bg-[var(--color-border)]" />
                <ul className="space-y-0.5">
                  {categories.map((c) => {
                    const active = pathname === `/productos/${c.slug}`;
                    return (
                      <li key={c.slug}>
                        <Link
                          to="/productos/$category"
                          params={{ category: c.slug }}
                          className={
                            active
                              ? "block rounded-xl px-4 py-2.5 text-sm font-semibold bg-[var(--color-mint)] text-[var(--color-aqua-deep)]"
                              : "block rounded-xl px-4 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-[var(--color-mint)]/60 hover:text-foreground"
                          }
                        >
                          {c.name}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </aside>

            <div className="min-w-0">
              <Outlet />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
