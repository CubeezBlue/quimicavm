import { createFileRoute } from "@tanstack/react-router";
import { branches, site, whatsappLink } from "@/data/site";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { PageHero } from "@/components/PageHero";
import { ImageCarousel } from "@/components/ImageCarousel";
import sucursalesHero from "@/assets/hero-sucursales.jpg";

export const Route = createFileRoute("/sucursales")({
  head: () => ({
    meta: [
      { title: "Sucursales — Química VM" },
      {
        name: "description",
        content:
          "Visitanos en cualquiera de nuestras cinco sucursales: Villa María, Córdoba Capital, Villa Nueva, Oliva y General Cabrera. Conocé dirección y horarios de cada local.",
      },
      { property: "og:title", content: "Sucursales — Química VM" },
      {
        property: "og:description",
        content: "Dirección, horarios y galería de cada sucursal de Química VM.",
      },
    ],
  }),
  component: Sucursales,
});

function Sucursales() {
  return (
    <>
      <PageHero
        eyebrow="Encontranos"
        title="Cada vez"
        accent="más cerca tuyo."
        description="Nos podés encontrar en Villa María, Córdoba Capital, Villa Nueva, Oliva y General Cabrera. Seguimos expandiéndonos para llegar a todos nuestros clientes con la misma atención personalizada de siempre."
        actions={<WhatsAppButton variant="hero" label="Hablar con una sucursal" />}
        image={{ src: sucursalesHero, alt: "Autoservicio Mayorista Química VM — sucursales" }}
        imageMode="background"
      />

      {/* Intro */}
      <section className="border-y border-[var(--color-border)] bg-white py-16">
        <div className="container-page grid gap-10 md:grid-cols-3">
          {[
            {
              t: "5",
              k: "Sucursales",
              d: "Villa María, Córdoba Capital, Villa Nueva, Oliva y General Cabrera.",
            },
            {
              t: "120 km",
              k: "De cobertura",
              d: "Envíos a domicilio en Villa María y región una vez al mes.",
            },
            {
              t: "3+ años",
              k: "En el mercado",
              d: "Creciendo junto a nuestros clientes en toda la provincia.",
            },
          ].map((s) => (
            <div key={s.k}>
              <div className="text-4xl font-semibold tracking-tight text-[var(--color-aqua-deep)] md:text-5xl">
                {s.t}
              </div>
              <div className="mt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                {s.k}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Per-branch */}
      {branches.map((b, i) => (
        <section
          key={b.slug}
          id={b.slug}
          className={`py-20 md:py-28 ${i % 2 === 0 ? "bg-white" : ""}`}
          style={i % 2 === 1 ? { background: "oklch(0.985 0.012 185)" } : undefined}
        >
          <div className="container-page">
            <div
              className={`grid items-center gap-12 lg:grid-cols-2 ${
                i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
              }`}
            >
              <div>
                <ImageCarousel images={b.images} aspect="aspect-[4/3]" />
              </div>

              <div>
                <span className="inline-block rounded-full bg-[var(--color-mint)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--color-aqua-deep)]">
                  {b.city}
                </span>
                <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
                  {b.name.split("—")[0].trim()}{" "}
                  <span
                    className="font-bold italic text-[var(--color-aqua-deep)]"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    {b.name.split("—")[1]?.trim() ?? ""}
                  </span>
                </h2>
                <p className="mt-5 leading-relaxed text-foreground/85">{b.intro}</p>

                <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                  {b.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-foreground/85">
                      <svg
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-aqua-deep)]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                      </svg>
                      {h}
                    </li>
                  ))}
                </ul>

                <dl className="mt-8 space-y-3 rounded-2xl border border-[var(--color-border)] bg-white p-6 text-sm">
                  <Row label="Dirección" value={b.address} />
                  <Row label="Horarios" value={b.hours} />
                  <Row
                    label="Teléfono"
                    value={
                      <a href={site.phoneHref} className="hover:text-[var(--color-aqua-deep)]">
                        {b.phone}
                      </a>
                    }
                  />
                  <Row
                    label="WhatsApp"
                    value={
                      <a
                        href={whatsappLink(`Hola, escribo desde ${b.city}.`)}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-[var(--color-aqua-deep)]"
                      >
                        {b.whatsapp}
                      </a>
                    }
                  />
                </dl>

                <div className="mt-6 flex flex-wrap gap-3">
                  <WhatsAppButton message={`Hola, quería visitar ${b.name}.`} />
                  <a
                    href={b.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-xl border border-[var(--color-border)] bg-white px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-[var(--color-aqua-deep)] hover:text-[var(--color-aqua-deep)]"
                  >
                    Cómo llegar →
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-12 overflow-hidden rounded-3xl border border-[var(--color-border)]">
              <iframe
                title={`Mapa ${b.name}`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(b.mapsQuery)}&output=embed`}
                loading="lazy"
                className="h-[380px] w-full border-0"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      ))}
    </>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex gap-3 border-b border-[var(--color-border)]/60 pb-2 last:border-0 last:pb-0">
      <dt className="w-24 shrink-0 text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground pt-1">
        {label}
      </dt>
      <dd className="text-foreground">{value}</dd>
    </div>
  );
}
