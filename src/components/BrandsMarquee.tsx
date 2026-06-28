import basf from "@/assets/basf.png";
import chemoil from "@/assets/chemoil.png";
import wacker from "@/assets/wacker.png";
import wackerSilicones from "@/assets/wacker-silicones.png";
import iluminarte from "@/assets/brand-iluminarte.jpg";
import difplast from "@/assets/brand-difplast.jpg";
import intercan from "@/assets/brand-intercan.png";
import practihouse from "@/assets/brand-practihouse.png";
import gemplast from "@/assets/brand-gemplast.png";
import aromanza from "@/assets/brand-aromanza.webp";

const brands: { name: string; logo: string }[] = [
  { name: "BASF", logo: basf },
  { name: "Chemoil", logo: chemoil },
  { name: "Wacker", logo: wacker },
  { name: "Wacker Silicones", logo: wackerSilicones },
  { name: "Iluminarte", logo: iluminarte },
  { name: "Dif Plast", logo: difplast },
  { name: "Intercan", logo: intercan },
  { name: "Practi House", logo: practihouse },
  { name: "Gemplast", logo: gemplast },
  { name: "Aromanza", logo: aromanza },
];

export function BrandsMarquee() {
  const loop = [...brands, ...brands];
  return (
    <section className="border-y border-[var(--color-border)] bg-white py-14 overflow-hidden">
      <div className="container-page mb-8 text-center">
        <span className="inline-block rounded-full border border-[var(--color-aqua)]/30 bg-[var(--color-mint)] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-aqua-deep)]">
          Comercializamos con
        </span>
        <h2 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">
          Marcas de{" "}
          <span
            className="font-bold italic text-[var(--color-aqua-deep)]"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            primer nivel.
          </span>
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Distribuidores oficiales de <span className="font-semibold text-foreground">ACG</span> y{" "}
          <span className="font-semibold text-foreground">Recasal</span>.
        </p>
      </div>
      <div className="relative">
        <div className="flex w-max items-center gap-10 animate-[marquee_50s_linear_infinite] px-4">
          {loop.map((b, i) => (
            <div
              key={i}
              className="flex h-20 w-40 shrink-0 items-center justify-center px-4"
            >
              <img
                src={b.logo}
                alt={b.name}
                loading="lazy"
                className="max-h-16 max-w-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
