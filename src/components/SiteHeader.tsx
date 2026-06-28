import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { site } from "@/data/site";

const nav = [
  { to: "/", label: "Inicio" },
  { to: "/empresa", label: "Empresa" },
  { to: "/productos", label: "Productos" },
  { to: "/sucursales", label: "Sucursales" },
  { to: "/contacto", label: "Contacto" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[oklch(0.18_0.03_220)]/95 backdrop-blur supports-[backdrop-filter]:bg-[oklch(0.18_0.03_220)]/85 text-white">
      <div className="container-page flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <Logo className="h-9 w-9" />
          <div className="leading-tight">
            <div className="font-display text-base font-semibold tracking-tight text-white">
              Química <span className="text-[var(--color-aqua)]">VM</span>
            </div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-white/60">
              Insumos de limpieza
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="rounded-full px-4 py-2 text-sm font-medium text-white/70 transition-colors hover:text-white hover:bg-white/10"
              activeProps={{
                className:
                  "rounded-full px-4 py-2 text-sm font-medium bg-[var(--color-aqua)]/20 text-[var(--color-aqua)]",
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={site.phoneHref}
            className="text-sm font-medium text-white/80 hover:text-white"
          >
            {site.phoneDisplay}
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white"
          aria-label="Abrir menú"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 6l12 12M6 18L18 6" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/10 bg-[oklch(0.18_0.03_220)]">
          <nav className="container-page flex flex-col py-3">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: item.to === "/" }}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-white/70"
                activeProps={{
                  className:
                    "rounded-lg px-3 py-2.5 text-sm font-medium bg-white/10 text-[var(--color-aqua)]",
                }}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={site.phoneHref}
              className="mt-2 rounded-lg px-3 py-2.5 text-sm font-medium text-white/70"
            >
              📞 {site.phoneDisplay}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="vmGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="oklch(0.82 0.12 195)" />
          <stop offset="100%" stopColor="oklch(0.55 0.13 215)" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="36" height="36" rx="10" fill="url(#vmGrad)" />
      <path
        d="M20 9 C 14 9, 11 14, 11 19 C 11 25, 16 30, 20 31 C 24 30, 29 25, 29 19 C 29 14, 26 9, 20 9 Z"
        fill="white"
        opacity="0.95"
      />
      <text
        x="20"
        y="24"
        textAnchor="middle"
        fontFamily="Sora, sans-serif"
        fontWeight="700"
        fontSize="11"
        fill="oklch(0.45 0.12 215)"
      >
        VM
      </text>
    </svg>
  );
}
