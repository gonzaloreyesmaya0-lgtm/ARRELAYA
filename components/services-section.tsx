import { servicios } from '@/lib/data'

export function ServicesSection() {
  return (
    <section id="servicios" className="border-t border-border bg-muted/40">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-heading text-sm font-semibold uppercase tracking-wide text-primary">
            Servicios
          </p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-balance text-foreground sm:text-4xl">
            Todo lo que tu hogar necesita, en un solo sitio
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            Desde una fuga a medianoche hasta la reforma completa del baño. Elige el servicio y te
            conectamos con el profesional adecuado.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {servicios.map((s) => {
            const Icon = s.icon
            return (
              <div
                key={s.id}
                className="group flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-secondary/5"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-6" />
                </span>
                <h3 className="font-heading text-lg font-bold text-foreground">{s.nombre}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{s.descripcion}</p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {s.ejemplos.slice(0, 3).map((e) => (
                    <span
                      key={e}
                      className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground"
                    >
                      {e}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
