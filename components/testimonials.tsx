import { Star, Quote } from 'lucide-react'

const testimonios = [
  {
    texto:
      'Se me inundó la cocina un domingo por la noche. Rellené la encuesta y en 15 minutos tenía un fontanero en casa. El precio fue exactamente el que me dijeron.',
    nombre: 'Ana R.',
    ciudad: 'Madrid',
  },
  {
    texto:
      'Me encanta que te den una horquilla de precios antes de nada. Sin llamadas, sin agobios. El electricista era un crack y muy puntual.',
    nombre: 'Jordi M.',
    ciudad: 'Barcelona',
  },
  {
    texto:
      'Reformamos el baño entero. Comparé tres profesionales de la zona con sus reseñas y elegí con total confianza. Repetiré seguro.',
    nombre: 'Lorena P.',
    ciudad: 'Valencia',
  },
]

export function Testimonials() {
  return (
    <section className="border-t border-border bg-muted/40">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-heading text-sm font-semibold uppercase tracking-wide text-primary">
            Opiniones
          </p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-balance text-foreground sm:text-4xl">
            Miles de hogares ya confían en nosotros
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonios.map((t) => (
            <figure
              key={t.nombre}
              className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6"
            >
              <Quote className="size-7 text-primary/30" />
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-primary text-primary" />
                ))}
              </div>
              <blockquote className="text-sm leading-relaxed text-foreground">
                {'"'}
                {t.texto}
                {'"'}
              </blockquote>
              <figcaption className="mt-auto text-sm font-semibold text-foreground">
                {t.nombre}
                <span className="font-normal text-muted-foreground"> · {t.ciudad}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
