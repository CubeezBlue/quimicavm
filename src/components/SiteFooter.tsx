import { Link } from "@tanstack/react-router";
import { site, branches, whatsappLink } from "@/data/site";
import { Logo } from "./SiteHeader";

export function SiteFooter() {
  return (
    <footer className="mt-0 border-t border-white/10 bg-[oklch(0.16_0.03_220)] text-white/80">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <Logo className="h-9 w-9" />
            <div className="font-display text-lg font-semibold text-white">{site.name}</div>
          </div>
          <p className="mt-3 max-w-sm text-sm text-white/60">
            {site.description}
          </p>
          <p className="mt-4 text-xs text-white/50">{site.hours}</p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white">Navegación</h4>
          <ul className="mt-3 space-y-2 text-sm text-white/60">
            <li><Link to="/" className="hover:text-white">Inicio</Link></li>
            <li><Link to="/empresa" className="hover:text-white">Empresa</Link></li>
            <li><Link to="/productos" className="hover:text-white">Productos</Link></li>
            <li><Link to="/sucursales" className="hover:text-white">Sucursales</Link></li>
            <li><Link to="/contacto" className="hover:text-white">Contacto</Link></li>
          </ul>
        </div>

        {branches.map((b) => (
          <div key={b.name}>
            <h4 className="text-sm font-semibold text-white">{b.city}</h4>
            <ul className="mt-3 space-y-2 text-sm text-white/60">
              <li>{b.address}</li>
              <li>
                <a href={site.phoneHref} className="hover:text-white">
                  {b.phone}
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink(`Hola, escribo desde ${b.city}.`)}
                  className="hover:text-white"
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp {b.whatsapp}
                </a>
              </li>
              <li>
                <a
                  href={b.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[var(--color-aqua)]"
                >
                  Cómo llegar →
                </a>
              </li>
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container-page py-5 text-xs text-white/50 flex flex-col md:flex-row md:justify-between gap-2">
          <span>© {new Date().getFullYear()} {site.name}. Todos los derechos reservados.</span>
          <span>
            <a href={`mailto:${site.email}`} className="hover:text-white">
              {site.email}
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
