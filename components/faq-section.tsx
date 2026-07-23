'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'

const faqs = [
  {
    q: '¿Cómo se calcula la horquilla de precios?',
    a: 'Analizamos miles de trabajos reales realizados en tu zona para el mismo tipo de servicio y complejidad. Te mostramos un rango orientativo antes de contactar con nadie. El precio final siempre lo confirma el profesional tras valorar el trabajo.',
  },
  {
    q: '¿Tiene algún coste pedir presupuesto?',
    a: 'No. Rellenar la encuesta, ver la estimación de precios y recibir recomendaciones de profesionales es totalmente gratuito y sin compromiso.',
  },
  {
    q: '¿Cómo verificáis a los profesionales?',
    a: 'Comprobamos su titulación, seguro de responsabilidad civil y las reseñas de clientes anteriores. Solo los profesionales que superan nuestro proceso de verificación aparecen recomendados.',
  },
  {
    q: '¿Qué pasa si no quedo satisfecho con el trabajo?',
    a: 'Todos los trabajos cuentan con una garantía de 12 meses. Si algo no sale como esperabas, nuestro equipo de soporte media contigo y el profesional para resolverlo.',
  },
  {
    q: '¿En qué ciudades estáis disponibles?',
    a: 'Operamos en las principales ciudades de España y seguimos ampliando cobertura cada mes. Introduce tu ciudad o código postal en la encuesta para ver los profesionales disponibles cerca de ti.',
  },
]

export function FaqSection() {
  const [abierto, setAbierto] = useState<number | null>(0)

  return (
    <section id="faq" className="border-t border-border">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="text-center">
          <p className="font-heading text-sm font-semibold uppercase tracking-wide text-primary">
            Preguntas frecuentes
          </p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-balance text-foreground sm:text-4xl">
            Resolvemos tus dudas
          </h2>
        </div>

        <div className="mt-10 flex flex-col gap-3">
          {faqs.map((f, i) => {
            const activo = abierto === i
            return (
              <div key={f.q} className="rounded-2xl border border-border bg-card">
                <button
                  type="button"
                  onClick={() => setAbierto(activo ? null : i)}
                  aria-expanded={activo}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                >
                  <span className="font-heading text-base font-semibold text-foreground">{f.q}</span>
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-muted text-foreground">
                    {activo ? <Minus className="size-4" /> : <Plus className="size-4" />}
                  </span>
                </button>
                <div
                  className={cn(
                    'grid overflow-hidden transition-all duration-300 ease-out',
                    activo ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
