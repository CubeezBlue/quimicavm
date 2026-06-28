import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { site, branches, whatsappLink } from "@/data/site";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { PageHero } from "@/components/PageHero";
import contactHero from "@/assets/vm-3.webp";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto — Química VM" },
      {
        name: "description",
        content:
          "Comunicate con Química VM por WhatsApp, teléfono, email o nuestro formulario. Sucursales en Villa María y Córdoba Capital.",
      },
      { property: "og:title", content: "Contacto — Química VM" },
      {
        property: "og:description",
        content:
          "Escribinos por WhatsApp, completá el formulario o visitanos en Villa María o Córdoba.",
      },
    ],
  }),
  component: Contacto,
});

function Contacto() {
  return (
    <>
      <PageHero
        eyebrow="Hablemos"
        title="Estamos para"
        accent="ayudarte."
        description="Completá el formulario, escribinos por WhatsApp o acercate a cualquiera de nuestras dos sucursales. Te respondemos en horario comercial."
        actions={
          <WhatsAppButton
            variant="hero"
            message="Hola Química VM, me gustaría hacer una consulta."
          />
        }
        image={{ src: contactHero, alt: "Sucursal de Química VM" }}
        imageMode="background"
      />

      {/* Formulario + datos rápidos */}
      <section className="py-20 md:py-24" style={{ background: "oklch(0.985 0.012 185)" }}>
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
            <ContactForm />

            <aside className="space-y-4">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                Otros canales{" "}
                <span
                  className="font-bold italic text-[var(--color-aqua-deep)]"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  directos.
                </span>
              </h2>
              <QuickItem label="Teléfono" value={site.phoneDisplay} href={site.phoneHref} />
              <QuickItem label="Email" value={site.email} href={`mailto:${site.email}`} />
              <QuickItem label="WhatsApp" value={site.whatsappDisplay} href={whatsappLink()} />
              <QuickItem label="Horarios" value={site.hours} />
              <QuickItem label="Envíos" value={site.shipping} />
            </aside>
          </div>
        </div>
      </section>

      {/* Sucursales */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-page">
          <div className="mb-12 max-w-2xl">
            <span className="inline-block rounded-full border border-[var(--color-aqua)]/30 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-aqua-deep)]">
              Nuestras sucursales
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
              Dos puntos para{" "}
              <span
                className="font-bold italic text-[var(--color-aqua-deep)]"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                visitarnos.
              </span>
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {branches.map((b) => (
              <div
                key={b.name}
                className="rounded-3xl border border-[var(--color-border)] bg-white p-8 shadow-sm"
              >
                <h3 className="text-xl font-bold tracking-tight text-foreground">{b.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{b.city}</p>

                <dl className="mt-6 space-y-3 text-sm">
                  <Row label="Dirección" value={b.address} />
                  <Row label="Teléfono" value={b.phone} href={site.phoneHref} />
                  <Row label="WhatsApp" value={b.whatsapp} href={whatsappLink(`Hola, escribo desde ${b.city}.`)} />
                  <Row label="Horarios" value={b.hours} />
                </dl>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={b.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center rounded-xl border border-[var(--color-border)] bg-white px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-[var(--color-aqua-deep)] hover:text-[var(--color-aqua-deep)]"
                  >
                    Cómo llegar →
                  </a>
                  <WhatsAppButton
                    label={`WhatsApp ${b.city.split(",")[0]}`}
                    message={`Hola Química VM, escribo desde ${b.city}.`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hola Química VM, soy ${form.name.trim()}.%0A%0A${form.message.trim()}%0A%0AContacto: ${form.email} · ${form.phone}`;
    window.open(`https://wa.me/${site.whatsappNumber}?text=${text}`, "_blank");
  };

  const input =
    "w-full rounded-xl border border-[var(--color-border)] bg-white px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-[var(--color-aqua-deep)] focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-[var(--color-border)] bg-white p-8 shadow-sm md:p-10"
    >
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">
        Formulario de{" "}
        <span
          className="font-bold italic text-[var(--color-aqua-deep)]"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          contacto.
        </span>
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Completá los datos y te respondemos por WhatsApp o email.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <Field label="Nombre" required>
          <input
            required
            maxLength={100}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={input}
            placeholder="Tu nombre"
          />
        </Field>
        <Field label="Teléfono">
          <input
            maxLength={30}
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className={input}
            placeholder="(0353) 15-..."
          />
        </Field>
        <Field label="Email" required className="sm:col-span-2">
          <input
            required
            type="email"
            maxLength={255}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className={input}
            placeholder="tu@email.com"
          />
        </Field>
        <Field label="Mensaje" required className="sm:col-span-2">
          <textarea
            required
            maxLength={1000}
            rows={5}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className={`${input} resize-none`}
            placeholder="Contanos qué productos o presentaciones te interesan."
          />
        </Field>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex items-center justify-center rounded-xl bg-[var(--color-aqua-deep)] px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-[var(--color-aqua)]"
      >
        Enviar consulta
      </button>
      <p className="mt-3 text-xs text-muted-foreground">
        Al enviar abrimos WhatsApp con tu mensaje listo para confirmar.
      </p>
    </form>
  );
}

function Field({
  label,
  required,
  className = "",
  children,
}: {
  label: string;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
        {label}
        {required && <span className="ml-1 text-[var(--color-aqua-deep)]">*</span>}
      </span>
      {children}
    </label>
  );
}

function QuickItem({ label, value, href }: { label: string; value: string; href?: string }) {
  const inner = href ? (
    <a href={href} className="font-semibold text-foreground hover:text-[var(--color-aqua-deep)]">
      {value}
    </a>
  ) : (
    <span className="font-semibold text-foreground">{value}</span>
  );
  return (
    <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5 shadow-sm">
      <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
        {label}
      </div>
      <div className="mt-1 text-sm">{inner}</div>
    </div>
  );
}

function Row({ label, value, href }: { label: string; value: string; href?: string }) {
  return (
    <div className="flex gap-3">
      <dt className="w-24 shrink-0 text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground pt-1">
        {label}
      </dt>
      <dd className="flex-1 text-sm">
        {href ? (
          <a href={href} className="font-semibold text-foreground hover:text-[var(--color-aqua-deep)]">
            {value}
          </a>
        ) : (
          <span className="text-foreground">{value}</span>
        )}
      </dd>
    </div>
  );
}
