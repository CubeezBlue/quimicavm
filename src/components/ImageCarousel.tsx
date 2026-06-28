import { useEffect, useState } from "react";

type Image = { src: string; alt: string };

export function ImageCarousel({
  images,
  aspect = "aspect-[4/3]",
  autoplay = true,
}: {
  images: Image[];
  aspect?: string;
  autoplay?: boolean;
}) {
  const [active, setActive] = useState(0);
  const total = images.length;

  useEffect(() => {
    if (!autoplay || total <= 1) return;
    const id = setInterval(() => setActive((i) => (i + 1) % total), 5000);
    return () => clearInterval(id);
  }, [autoplay, total]);

  if (!total) return null;

  return (
    <div className="space-y-3">
      <div
        className={`relative ${aspect} w-full overflow-hidden rounded-3xl border border-[var(--color-border)] bg-black`}
      >
        {images.map((img, i) => (
          <img
            key={i}
            src={img.src}
            alt={img.alt}
            loading={i === 0 ? "eager" : "lazy"}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              i === active ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {total > 1 && (
          <>
            <button
              type="button"
              aria-label="Anterior"
              onClick={() => setActive((i) => (i - 1 + total) % total)}
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/30 bg-white/15 p-2 text-white backdrop-blur transition hover:bg-white/30"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Siguiente"
              onClick={() => setActive((i) => (i + 1) % total)}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/30 bg-white/15 p-2 text-white backdrop-blur transition hover:bg-white/30"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
              {images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Imagen ${i + 1}`}
                  onClick={() => setActive(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === active ? "w-6 bg-white" : "w-3 bg-white/50 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {total > 1 && (
        <div className="grid grid-cols-4 gap-2">
          {images.map((img, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              className={`relative aspect-[4/3] overflow-hidden rounded-xl border transition ${
                i === active
                  ? "border-[var(--color-aqua-deep)] ring-2 ring-[var(--color-aqua-deep)]/30"
                  : "border-[var(--color-border)] opacity-70 hover:opacity-100"
              }`}
            >
              <img src={img.src} alt="" loading="lazy" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
