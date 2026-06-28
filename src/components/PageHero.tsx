import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: ReactNode;
  /** Word(s) wrapped in serif italic accent, appended after `title`. */
  accent?: string;
  description?: ReactNode;
  actions?: ReactNode;
  /** Image displayed beside the hero text (side mode) or as a full background. */
  image?: { src: string; alt: string };
  /** How to render `image`. Defaults to "side". */
  imageMode?: "side" | "background";
};

export function PageHero({
  eyebrow,
  title,
  accent,
  description,
  actions,
  image,
  imageMode = "side",
}: Props) {
  if (image && imageMode === "background") {
    return (
      <section className="relative overflow-hidden">
        <img
          src={image.src}
          alt={image.alt}
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          aria-hidden
          style={{
            background:
              "linear-gradient(135deg, oklch(0.25 0.05 200 / 0.85) 0%, oklch(0.35 0.08 195 / 0.65) 55%, oklch(0.45 0.13 200 / 0.55) 100%)",
          }}
        />
        <div className="container-page relative py-24 md:py-32">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full border border-white/40 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur">
              {eyebrow}
            </span>
            <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight text-white md:text-6xl">
              {title}
              {accent && (
                <>
                  {" "}
                  <span
                    className="font-bold italic text-[var(--color-mint)]"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    {accent}
                  </span>
                </>
              )}
            </h1>
            {description && (
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
                {description}
              </p>
            )}
            {actions && (
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{actions}</div>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden bg-white">
      <div
        className="absolute inset-0 -z-10"
        aria-hidden
        style={{
          background:
            "linear-gradient(135deg, oklch(0.985 0.015 185) 0%, #ffffff 55%, oklch(0.96 0.05 175) 100%)",
        }}
      />
      <div
        aria-hidden
        className="absolute top-0 right-0 -z-10 h-full w-1/2 rounded-bl-[180px]"
        style={{ background: "oklch(0.72 0.13 200 / 0.07)" }}
      />
      <div className="container-page py-20 md:py-24">
        <div
          className={
            image
              ? "grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]"
              : ""
          }
        >
          <div className={image ? "max-w-2xl" : "max-w-3xl"}>
            <span className="inline-block rounded-full border border-[var(--color-aqua)]/30 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-aqua-deep)]">
              {eyebrow}
            </span>
            <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight text-foreground md:text-6xl">
              {title}
              {accent && (
                <>
                  {" "}
                  <span
                    className="font-bold italic text-[var(--color-aqua-deep)]"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    {accent}
                  </span>
                </>
              )}
            </h1>
            {description && (
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                {description}
              </p>
            )}
            {actions && (
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{actions}</div>
            )}
          </div>

          {image && (
            <div className="relative">
              <div
                aria-hidden
                className="absolute -inset-4 -z-10 rounded-[2rem]"
                style={{ background: "oklch(0.72 0.13 200 / 0.15)" }}
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-[var(--color-border)] bg-white shadow-xl md:aspect-[5/6]">
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="eager"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
