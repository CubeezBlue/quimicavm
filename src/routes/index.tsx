import { createFileRoute, Link } from "@tanstack/react-router";
import { categories } from "@/data/products";
import { branches } from "@/data/site";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { HeroSlider } from "@/components/HeroSlider";
import { BrandsMarquee } from "@/components/BrandsMarquee";
import { ShippingZones } from "@/components/ShippingZones";




export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Química VM — Insumos de limpieza en Villa María, Córdoba" },
      {
        name: "description",
        content:
          "Mayorista y minorista de productos de limpieza. Más de 11 líneas: detergentes, desodorantes, cloro, pileta, automotor y más. Envíos en 120 km.",
      },
    ],
  }),
  component: Home,
});

const valueProps = [
  {
    title: "Calidad industrial",
    body: "Fórmulas concentradas de alto rendimiento listas para uso profesional.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Venta mayorista",
    body: "Precios competitivos y stock permanente para grandes consumos.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
  },
  {
    title: "Envíos en 120 km",
    body: "Logística propia para que tu negocio nunca se quede sin insumos.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: "Asesoramiento",
    body: "Te ayudamos a elegir la línea ideal para tu rubro y volumen.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M21 12a8 8 0 11-15.94 1.4L4 20l5.5-1.45A8 8 0 0021 12z" />
      </svg>
    ),
  },
];

function Home() {
  return (
    <>
      {/* HERO — Slider */}
      <HeroSlider />


      {/* VALUE PROPS — banda horizontal */}
      <section className="border-y border-[var(--color-border)] bg-white py-16">
        <div className="container-page">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
            {valueProps.map((v) => (
              <div key={v.title} className="flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-mint)] text-[var(--color-aqua-deep)]">
                  {v.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold tracking-tight text-foreground">{v.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{v.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORÍAS — editorial cards */}
      <section className="py-24" style={{ background: "oklch(0.985 0.012 185)" }}>
        <div className="container-page">
          <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
                Nuestras{" "}
                <span
                  className="font-bold italic text-[var(--color-aqua-deep)]"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  categorías
                </span>
              </h2>
              <p className="mt-4 max-w-md text-muted-foreground">
                Explorá nuestra amplia gama de productos especializados en 11 líneas distintas.
              </p>
            </div>
            <Link
              to="/productos"
              className="group inline-flex items-center font-bold text-[var(--color-aqua-deep)]"
            >
              Explorar todos los productos
              <svg
                className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.slice(0, 6).map((c, i) => {
              return (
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
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-mint)] text-[var(--color-aqua-deep)] transition-colors group-hover:bg-[var(--color-aqua-deep)] group-hover:text-white">
                      <span className="font-display text-sm font-bold">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-bold leading-snug tracking-tight text-foreground">
                      {c.name}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                      {c.short}
                    </p>
                    <span className="mt-4 inline-flex items-center text-sm font-bold text-[var(--color-aqua-deep)] opacity-0 transition-opacity group-hover:opacity-100">
                      Ver más →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="mt-12 flex justify-center">
            <Link
              to="/productos"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--color-aqua-deep)] px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              Ver todas las categorías
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* MARCAS */}
      <BrandsMarquee />

      {/* SUCURSALES — mini */}
      <section className="bg-white py-20">
        <div className="container-page">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="inline-block rounded-full border border-[var(--color-aqua)]/30 bg-[var(--color-mint)] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-aqua-deep)]">
                Dónde encontrarnos
              </span>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
                Cinco sucursales,{" "}
                <span
                  className="font-bold italic text-[var(--color-aqua-deep)]"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  un mismo equipo.
                </span>
              </h2>
              <p className="mt-3 max-w-xl text-muted-foreground">
                Atendemos desde Villa María, Córdoba Capital, Villa Nueva, Oliva y General Cabrera, para llegar a más clientes en toda la provincia.
              </p>
            </div>
            <Link
              to="/sucursales"
              className="group inline-flex items-center font-bold text-[var(--color-aqua-deep)]"
            >
              Ver sucursales
              <svg className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {branches.filter(b => b.images.length > 0).map((b) => (
              <Link
                key={b.slug}
                to="/sucursales"
                className="group relative overflow-hidden rounded-3xl border border-[var(--color-border)] shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <img
                    src={b.images[0].src}
                    alt={b.images[0].alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="bg-white p-6">
                  <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--color-aqua-deep)]">
                    Sucursal
                  </div>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight">{b.city}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{b.hours}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ZONA DE ENVÍOS */}
      <ShippingZones />



      {/* CTA */}
      <section className="container-page py-24">
        <div
          className="relative overflow-hidden rounded-3xl border border-[var(--color-border)] p-10 md:p-16"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.96 0.05 175) 0%, #ffffff 60%, oklch(0.92 0.08 195 / 0.5) 100%)",
          }}
        >
          <div className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-center">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                ¿Listo para hacer tu{" "}
                <span
                  className="font-bold italic text-[var(--color-aqua-deep)]"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  pedido?
                </span>
              </h2>
              <p className="mt-4 max-w-xl text-muted-foreground">
                Escribinos por WhatsApp y te asesoramos sobre la línea ideal para tu negocio.
              </p>
            </div>
            <div className="flex md:justify-end">
              <WhatsAppButton variant="hero" message="Hola Química VM, quería armar un pedido." />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
