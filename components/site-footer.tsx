import { Wrench, ArrowRight } from 'lucide-react'
import { servicios } from '@/lib/data'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary text-secondary-foreground">
      {/* CTA */}
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-col items-center gap-6 rounded-3xl bg-primary px-6 py-12 text-center text-primary-foreground">
          <h2 className="max-w-2xl font-heading text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
            ¿Algo que arreglar en casa? Empieza ahora
          </h2>
          <p className="max-w-md text-pretty text-primary-foreground/80">
            Presupuesto orientativo y profesionales verificados en menos de un minuto. Gratis y sin
            compromiso.
          </p>
          <a
            href="#top"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-secondary px-6 text-sm font-semibold text-secondary-foreground transition-transform hover:-translate-y-0.5"
          >
            Pedir presupuesto gratis
            <ArrowRight className="size-4" />
          </a>
        </div>
      </div>

      {/* Links */}
      <div className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <div className="grid gap-10 border-t border-secondary-foreground/10 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Wrench className="size-4" />
              </span>
              <span className="font-heading text-base font-extrabold">
                Casa Arreglada <span className="text-primary">Ya</span>
              </span>
            </div>
            <p className="max-w-xs text-sm text-secondary-foreground/60">
              La forma más rápida y transparente de arreglar tu casa con profesionales de confianza
              en toda España.
            </p>
          </div>

          <FooterCol
            titulo="Servicios"
            links={servicios.map((s) => ({ label: s.nombre, href: '#servicios' }))}
          />
          <FooterCol
            titulo="Empresa"
            links={[
              { label: 'Cómo funciona', href: '#como-funciona' },
              { label: 'Profesionales', href: '#profesionales' },
              { label: 'Únete como pro', href: '#top' },
              { label: 'Contacto', href: '#top' },
            ]}
          />
          <FooterCol
            titulo="Legal"
            links={[
              { label: 'Aviso legal', href: '#top' },
              { label: 'Privacidad', href: '#top' },
              { label: 'Cookies', href: '#top' },
              { label: 'Términos', href: '#top' },
            ]}
          />
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-secondary-foreground/10 pt-6 text-xs text-secondary-foreground/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Casa Arreglada Ya. Todos los derechos reservados.</p>
          <p>Hecho con cariño en España</p>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({
  titulo,
  links,
}: {
  titulo: string
  links: { label: string; href: string }[]
}) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="font-heading text-sm font-semibold">{titulo}</h3>
      <ul className="flex flex-col gap-2">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              className="text-sm text-secondary-foreground/60 transition-colors hover:text-primary"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
