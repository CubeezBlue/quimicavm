import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Instagram, Facebook, MessageCircle } from "lucide-react";
import { site, whatsappLink } from "@/data/site";
import logoAsset from "@/assets/logo-qvm.jpg";

const nav = [
  { to: "/", label: "Inicio" },
  { to: "/empresa", label: "Empresa" },
  { to: "/productos", label: "Productos" },
  { to: "/sucursales", label: "Sucursales" },
  { to: "/contacto", label: "Contacto" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const transparent = isHome && !scrolled && !open;

  const headerClass = transparent
    ? "fixed top-0 left-0 right-0 z-40 bg-transparent text-white"
    : "fixed top-0 left-0 right-0 z-40 border-b border-white/10 bg-[oklch(0.18_0.03_220)]/95 backdrop-blur supports-[backdrop-filter]:bg-[oklch(0.18_0.03_220)]/85 text-white";

  const socials = [
    { href: site.social.instagram, label: "Instagram", icon: Instagram },
    { href: site.social.facebook, label: "Facebook", icon: Facebook },
    { href: whatsappLink(), label: "WhatsApp", icon: MessageCircle },
  ];

  return (
    <>
      <header className={headerClass}>
        <div className="container-page flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
            <Logo className="h-9 w-9" />
            <div className="leading-tight">
              <div className="font-display text-base font-semibold tracking-tight text-white">
                Química <span className="text-[var(--color-aqua)]">VM</span>
              </div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-white/70">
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
                className="rounded-full px-4 py-2 text-sm font-medium text-white/80 transition-colors hover:text-white hover:bg-white/10"
                activeProps={{
                  className:
                    "rounded-full px-4 py-2 text-sm font-medium bg-[var(--color-aqua)]/25 text-[var(--color-aqua)]",
                }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-1.5">
            {socials.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/90 transition hover:bg-white/15 hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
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
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-white/80"
                  activeProps={{
                    className:
                      "rounded-lg px-3 py-2.5 text-sm font-medium bg-white/10 text-[var(--color-aqua)]",
                  }}
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-3 flex items-center gap-2 px-3 pb-2">
                {socials.map(({ href, label, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/90"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </nav>
          </div>
        )}
      </header>
      {/* Spacer to offset fixed header on non-home routes */}
      {!isHome && <div aria-hidden className="h-16" />}
    </>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <img
      src={logoAsset}
      alt="Química VM"
      className={`rounded-lg object-cover ${className}`}
    />
  );
}
