import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import slide1 from "@/assets/hero-home.jpg";
import slide2 from "@/assets/slider-2.jpg";
import slide3 from "@/assets/slider-3.jpg";

type Slide = {
  image: string;
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  cta: { label: string; to?: string; whatsappMsg?: string };
};

const slides: Slide[] = [
  {
    image: slide1,
    eyebrow: "Soluciones B2B · Villa María",
    title: "La ciencia de la",
    accent: "limpieza profunda.",
    description:
      "Insumos químicos para hogares, comercios e industria. Mayoristas y minoristas con envíos en 120 km a la redonda.",
    cta: { label: "Ver catálogo completo", to: "/productos" },
  },
  {
    image: slide2,
    eyebrow: "Nueva línea",
    title: "Pileta cristalina,",
    accent: "verano sin preocupaciones.",
    description:
      "Que tus clientes puedan descansar en la calidad de nuestros productos para piletas.",
    cta: { label: "Conocer la línea", to: "/productos/productos-pileta" },
  },
  {
    image: slide3,
    eyebrow: "Stock permanente",
    title: "Todo lo que tu negocio",
    accent: "necesita, en un solo lugar.",
    description:
      "Comenzá la temporada con la gama más completa de productos profesionales del mercado.",
    cta: { label: "Hablar por WhatsApp", whatsappMsg: "Hola Química VM, quería pedir información mayorista." },
  },
];

export function HeroSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((i) => (i + 1) % slides.length), 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative h-[78vh] min-h-[560px] w-full overflow-hidden bg-black">
      {slides.map((s, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === active ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={i !== active}
        >
          <img
            src={s.image}
            alt=""
            className="h-full w-full object-cover"
            loading={i === 0 ? "eager" : "lazy"}
            width={1920}
            height={1080}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(100deg, rgba(8,18,28,0.78) 0%, rgba(8,18,28,0.55) 45%, rgba(8,18,28,0.15) 100%)",
            }}
          />
        </div>
      ))}

      <div className="relative z-10 flex h-full items-center">
        <div className="container-page">
          {slides.map((s, i) => (
            <div
              key={i}
              className={`max-w-3xl transition-all duration-700 ${
                i === active
                  ? "opacity-100 translate-y-0"
                  : "pointer-events-none absolute opacity-0 translate-y-4"
              }`}
            >
              <span className="inline-block rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur">
                {s.eyebrow}
              </span>
              <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl lg:text-7xl">
                {s.title}
                <br />
                <span
                  className="font-bold italic"
                  style={{ fontFamily: "var(--font-serif)", color: "oklch(0.88 0.13 195)" }}
                >
                  {s.accent}
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
                {s.description}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {s.cta.whatsappMsg ? (
                  <WhatsAppButton variant="hero" label={s.cta.label} message={s.cta.whatsappMsg} />
                ) : (
                  <Link
                    to={s.cta.to!}
                    className="inline-flex items-center justify-center rounded-xl bg-white px-8 py-4 text-base font-semibold text-foreground transition-colors hover:bg-[var(--color-aqua-deep)] hover:text-white"
                  >
                    {s.cta.label}
                  </Link>
                )}
                <WhatsAppButton
                  variant="hero"
                  label="WhatsApp"
                  message="Hola Química VM, quería hacer una consulta."
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Ir al slide ${i + 1}`}
            onClick={() => setActive(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === active ? "w-10 bg-white" : "w-6 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>

      <button
        type="button"
        aria-label="Anterior"
        onClick={() => setActive((i) => (i - 1 + slides.length) % slides.length)}
        className="absolute left-4 top-1/2 z-20 hidden -translate-y-1/2 rounded-full border border-white/30 bg-white/10 p-3 text-white backdrop-blur transition hover:bg-white/20 md:block"
      >
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        type="button"
        aria-label="Siguiente"
        onClick={() => setActive((i) => (i + 1) % slides.length)}
        className="absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 rounded-full border border-white/30 bg-white/10 p-3 text-white backdrop-blur transition hover:bg-white/20 md:block"
      >
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </section>
  );
}
