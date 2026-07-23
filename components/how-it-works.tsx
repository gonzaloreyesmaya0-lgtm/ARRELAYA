import { ClipboardList, Euro, CalendarCheck } from 'lucide-react'

const pasos = [
  {
    icon: ClipboardList,
    titulo: 'Cuéntanos el problema',
    desc: 'Responde una encuesta rápida sobre el servicio que necesitas y los detalles del trabajo.',
  },
  {
    icon: Euro,
    titulo: 'Recibe tu horquilla de precios',
    desc: 'Te mostramos al instante una estimación transparente basada en miles de trabajos reales.',
  },
  {
    icon: CalendarCheck,
    titulo: 'Elige y reserva a tu pro',
    desc: 'Comparamos profesionales verificados cerca de ti y reservas en un clic la fecha que quieras.',
  },
]

export function HowItWorks() {
  return (
    <section id="como-funciona" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-heading text-sm font-semibold uppercase tracking-wide text-primary">
            Cómo funciona
          </p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-balance text-foreground sm:text-4xl">
            Tres pasos y listo
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            Sin llamadas interminables ni presupuestos sorpresa. Automatizamos la parte aburrida
            para que solo te ocupes de tu casa.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pasos.map((p, i) => {
            const Icon = p.icon
            return (
              <div key={p.titulo} className="relative flex flex-col gap-4 rounded-2xl border border-border bg-card p-7">
                <span className="absolute right-6 top-6 font-heading text-5xl font-extrabold text-muted/70">
                  {i + 1}
                </span>
                <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Icon className="size-6" />
                </span>
                <h3 className="font-heading text-lg font-bold text-foreground">{p.titulo}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
