import { createFileRoute, Link } from "@tanstack/react-router";
import {
  values,
  companyStory,
  vision,
  mission,
  branches,
} from "@/data/site";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { PageHero } from "@/components/PageHero";
import { LightboxGallery } from "@/components/LightboxGallery";
import empresaHero from "@/assets/hero-empresa.jpg";
import opForklift from "@/assets/op-forklift.jpg";
import opWarehouse from "@/assets/op-warehouse.jpg";
import storefront from "@/assets/storefront.jpg";
import deliveryVan from "@/assets/delivery-van.jpg";
import brandBottles from "@/assets/brand-bottles.jpg";
import prodEnvases from "@/assets/prod-envases.jpg";
import prodTuppers from "@/assets/prod-tuppers.jpg";
import prodSahumerios from "@/assets/prod-sahumerios.jpg";
import prodBasureros from "@/assets/prod-basureros.jpg";


export const Route = createFileRoute("/empresa")({
  head: () => ({
    meta: [
      { title: "Empresa — Química VM" },
      {
        name: "description",
        content:
          "Química VM es una empresa joven de Villa María, dedicada a la producción y comercialización de productos químicos de limpieza. Conocé nuestra historia, valores, visión y misión.",
      },
      { property: "og:title", content: "Empresa — Química VM" },
      {
        property: "og:description",
        content: "Nuestra historia, valores, visión y misión.",
      },
    ],
  }),
  component: Empresa,
});

function Empresa() {
  const gallery = [
    { src: opForklift, alt: "Operario manejando autoelevador en planta" },
    { src: brandBottles, alt: "Línea de productos QVM en góndola" },
    { src: opWarehouse, alt: "Preparación de pedidos en depósito" },
    { src: storefront, alt: "Frente del local Química VM" },
    { src: deliveryVan, alt: "Vehículo de envíos Química VM" },
    { src: prodEnvases, alt: "Envases plásticos de fábrica" },
    { src: prodTuppers, alt: "Línea hogar Practi House" },
    { src: prodSahumerios, alt: "Sahumerios Iluminarte" },
    { src: prodBasureros, alt: "Cestos de residuos línea hogar" },
    ...branches[0].images,
    ...branches[1].images,
  ];

  return (
    <>
      <PageHero
        eyebrow="Nuestra empresa"
        title="Formulando ideas, fabricando"
        accent="confianza."
        description="Química VM es una empresa joven dedicada a la producción y comercialización de productos químicos de limpieza, con base en Villa María y sucursal en Córdoba Capital."
        actions={
          <>
            <WhatsAppButton variant="hero" label="Hablar con nosotros" />
            <Link
              to="/productos"
              className="inline-flex items-center justify-center rounded-xl border border-white/40 bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur transition-colors hover:bg-white/20"
            >
              Ver catálogo
            </Link>
          </>
        }
        image={{ src: empresaHero, alt: "Química VM — sucursal Villa María" }}
        imageMode="background"
      />


      {/* Historia */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-start">
            <div className="lg:sticky lg:top-24">
              <span className="inline-block rounded-full border border-[var(--color-aqua)]/30 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-aqua-deep)]">
                Nuestra historia
              </span>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
                Una idea simple que sigue{" "}
                <span
                  className="font-bold italic text-[var(--color-aqua-deep)]"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  creciendo.
                </span>
              </h2>
              <p className="mt-4 text-sm text-muted-foreground">
                Tres años en el mercado, cinco sucursales y la misma vocación de servicio.
              </p>
            </div>
            <div className="space-y-5">
              {companyStory.map((p, i) => (
                <p key={i} className="text-lg leading-relaxed text-foreground/85">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Galería */}
      <section className="border-y border-[var(--color-border)] py-20 md:py-24" style={{ background: "oklch(0.985 0.012 185)" }}>
        <div className="container-page">
          <div className="mb-10 max-w-2xl">
            <span className="inline-block rounded-full border border-[var(--color-aqua)]/30 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-aqua-deep)]">
              Galería
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
              Así trabajamos en{" "}
              <span
                className="font-bold italic text-[var(--color-aqua-deep)]"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                Química VM.
              </span>
            </h2>
            <p className="mt-3 text-muted-foreground">
              Un recorrido por nuestras sucursales, la fábrica y el equipo que está detrás de cada pedido.
            </p>
          </div>
          <LightboxGallery images={gallery} />

        </div>
      </section>

      {/* Valores cortos (cards) */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-page">
          <div className="mb-12 max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Calidad de producto,{" "}
              <span
                className="font-bold italic text-[var(--color-aqua-deep)]"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                calidad humana.
              </span>
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Nuestra forma de trabajar se apoya en cuatro pilares que se traducen en cada
              producto, cada presupuesto y cada cliente.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <article
                key={v.title}
                className="rounded-3xl border border-[var(--color-border)] bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-mint)] text-[var(--color-aqua-deep)] font-display text-base font-bold">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-6 text-lg font-bold tracking-tight text-foreground">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Visión / Misión */}
      <section className="py-20 md:py-24" style={{ background: "oklch(0.985 0.012 185)" }}>
        <div className="container-page grid gap-6 md:grid-cols-2">
          {[
            { title: "Visión", body: vision, kicker: "Hacia dónde vamos" },
            { title: "Misión", body: mission, kicker: "Lo que hacemos cada día" },
          ].map((b) => (
            <article
              key={b.title}
              className="rounded-3xl border border-[var(--color-border)] bg-white p-10 shadow-sm"
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--color-aqua-deep)]">
                {b.kicker}
              </span>
              <h3 className="mt-3 text-3xl font-semibold tracking-tight">
                <span
                  className="font-bold italic text-[var(--color-aqua-deep)]"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {b.title}.
                </span>
              </h3>
              <p className="mt-5 leading-relaxed text-foreground/85">{b.body}</p>
            </article>
          ))}
        </div>
      </section>

    </>
  );
}
