import { useEffect, useState } from "react";
import santafe from "@/assets/map-santafe.jpg";
import cordoba from "@/assets/map-cordoba.jpg";
import sanluis from "@/assets/map-sanluis-lapampa.jpg";
import van from "@/assets/delivery-van.jpg";

const maps = [
  { src: cordoba, alt: "Zona de envíos en Córdoba", label: "Córdoba" },
  { src: santafe, alt: "Zona de envíos en Santa Fe", label: "Santa Fe" },
  { src: sanluis, alt: "Zona de envíos en San Luis y La Pampa", label: "San Luis · La Pampa" },
];

const allImages = [
  { src: van, alt: "Vehículo de envíos Química VM", label: "Reparto" },
  ...maps,
];

export function ShippingZones() {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? null : (i + 1) % allImages.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? null : (i - 1 + allImages.length) % allImages.length));
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <section className="bg-white py-20 md:py-24">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <span className="inline-block rounded-full border border-[var(--color-aqua)]/30 bg-[var(--color-mint)] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-aqua-deep)]">
              Zona de envíos
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
              Llegamos a{" "}
              <span
                className="font-bold italic text-[var(--color-aqua-deep)]"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                toda la región.
              </span>
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
              Distribuimos en Córdoba, Santa Fe, San Luis y La Pampa con logística propia.
              Consultanos por tu localidad y armamos el envío.
            </p>
            <button
              type="button"
              onClick={() => setOpen(0)}
              className="group mt-6 block w-full overflow-hidden rounded-2xl border border-[var(--color-border)] text-left transition hover:shadow-lg"
            >
              <img
                src={van}
                alt="Vehículo de envíos Química VM"
                loading="lazy"
                className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105 md:h-64"
              />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {maps.map((m, i) => (
              <button
                type="button"
                key={m.label}
                onClick={() => setOpen(i + 1)}
                className="group overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-mint)]/40 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <img
                  src={m.src}
                  alt={m.alt}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <figcaption className="border-t border-[var(--color-border)] bg-white px-4 py-3 text-center text-sm font-semibold text-[var(--color-aqua-deep)]">
                  {m.label}
                </figcaption>
              </button>
            ))}
          </div>
        </div>
      </div>

      {open !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur"
          onClick={() => setOpen(null)}
        >
          <button
            type="button"
            aria-label="Cerrar"
            onClick={() => setOpen(null)}
            className="absolute right-5 top-5 rounded-full border border-white/30 bg-white/10 p-2 text-white hover:bg-white/20"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Anterior"
            onClick={(e) => { e.stopPropagation(); setOpen((i) => (i === null ? null : (i - 1 + allImages.length) % allImages.length)); }}
            className="absolute left-5 top-1/2 -translate-y-1/2 rounded-full border border-white/30 bg-white/10 p-3 text-white hover:bg-white/20"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Siguiente"
            onClick={(e) => { e.stopPropagation(); setOpen((i) => (i === null ? null : (i + 1) % allImages.length)); }}
            className="absolute right-5 top-1/2 -translate-y-1/2 rounded-full border border-white/30 bg-white/10 p-3 text-white hover:bg-white/20"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <img
            src={allImages[open].src}
            alt={allImages[open].alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] max-w-[92vw] rounded-2xl object-contain shadow-2xl"
          />
        </div>
      )}
    </section>
  );
}
