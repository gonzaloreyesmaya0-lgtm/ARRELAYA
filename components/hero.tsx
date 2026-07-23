import Image from 'next/image'
import { Star, ShieldCheck, Clock } from 'lucide-react'
import { SurveyWizard } from '@/components/survey-wizard'

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:py-20">
        {/* Left: copy */}
        <div className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="flex size-2 rounded-full bg-primary" />
            Más de 8.000 hogares reparados en España
          </span>

          <h1 className="font-heading text-4xl font-extrabold leading-[1.05] tracking-tight text-balance text-foreground sm:text-5xl lg:text-6xl">
            Tu casa arreglada,
            <span className="text-primary"> hoy mismo</span>
          </h1>

          <p className="max-w-md text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Cuéntanos qué necesitas y en menos de un minuto te damos una horquilla de precios
            transparente y los mejores profesionales verificados cerca de ti.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 text-sm font-medium text-foreground">
              <span className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-primary text-primary" />
                ))}
              </span>
              4,9/5 · 3.200 reseñas
            </div>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-3 pt-2">
            <li className="flex items-center gap-2 text-sm text-muted-foreground">
              <ShieldCheck className="size-5 text-primary" />
              Profesionales verificados
            </li>
            <li className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="size-5 text-primary" />
              Respuesta en minutos
            </li>
          </ul>

          <div className="relative mt-2 hidden overflow-hidden rounded-3xl border border-border lg:block">
            <Image
              src="/images/hero-profesional.png"
              alt="Profesional reparando la fontanería de una cocina"
              width={640}
              height={420}
              className="h-56 w-full object-cover"
              priority
            />
          </div>
        </div>

        {/* Right: wizard */}
        <div className="lg:pl-4">
          <SurveyWizard />
        </div>
      </div>
    </section>
  )
}
