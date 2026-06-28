import basfSrc from "@/assets/basf.png";
import chemoilSrc from "@/assets/chemoil.png";
import wackerSrc from "@/assets/wacker.png";
import wackerSilSrc from "@/assets/wacker-silicones.png";

const brands = [
  { name: "BASF", src: basfSrc },
  { name: "Chemoil", src: chemoilSrc },
  { name: "Wacker", src: wackerSrc },
  { name: "Wacker Silicones", src: wackerSilSrc },
];

export function BrandsMarquee() {
  const loop = [...brands, ...brands, ...brands];
  return (
    <section className="border-y border-[var(--color-border)] bg-white py-14 overflow-hidden">
      <div className="container-page mb-8 text-center">
        <span className="inline-block rounded-full border border-[var(--color-aqua)]/30 bg-[var(--color-mint)] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-aqua-deep)]">
          Marcas con las que trabajamos
        </span>
        <h2 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">
          Materias primas de{" "}
          <span
            className="font-bold italic text-[var(--color-aqua-deep)]"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            primer nivel.
          </span>
        </h2>
      </div>
      <div className="relative">
        <div className="flex w-max gap-16 animate-[marquee_30s_linear_infinite] px-8">
          {loop.map((b, i) => (
            <div key={i} className="flex h-20 w-44 shrink-0 items-center justify-center grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition">
              <img src={b.src} alt={b.name} className="max-h-full max-w-full object-contain" />
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
      `}</style>
    </section>
  );
}
