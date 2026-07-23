import Image from 'next/image'
import { Star, BadgeCheck, MapPin, ShieldCheck, Award, Users } from 'lucide-react'
import { getProfesionalesDestacados } from '@/app/actions/requests'
import { tradeLabels, type ServiceId } from '@/lib/data'

const garantias = [
  { icon: ShieldCheck, label: 'Identidad y titulación verificadas' },
  { icon: Award, label: 'Trabajo garantizado 12 meses' },
  { icon: Users, label: 'Valorados por clientes reales' },
]

export async function ProfessionalsSection() {
  const profesionales = await getProfesionalesDestacados()

  return (
    <section id="profesionales" className="border-t border-border bg-secondary text-secondary-foreground">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div className="flex flex-col gap-6">
            <p className="font-heading text-sm font-semibold uppercase tracking-wide text-primary">
              Profesionales
            </p>
            <h2 className="font-heading text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
              Solo los mejores entran en Casa Arreglada Ya
            </h2>
            <p className="text-pretty leading-relaxed text-secondary-foreground/70">
              Verificamos la titulación, el seguro y las reseñas de cada profesional antes de
              recomendarlo. Trabajas siempre con gente de confianza cerca de tu casa.
            </p>
            <ul className="flex flex-col gap-3">
              {garantias.map((g) => {
                const Icon = g.icon
                return (
                  <li key={g.label} className="flex items-center gap-3">
                    <span className="flex size-9 items-center justify-center rounded-lg bg-primary/15 text-primary">
                      <Icon className="size-5" />
                    </span>
                    <span className="text-sm font-medium">{g.label}</span>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {profesionales.map((p) => (
              <div
                key={p.id}
                className="flex flex-col items-center gap-3 rounded-2xl bg-card p-5 text-center text-card-foreground"
              >
                <Image
                  src={p.avatarUrl || '/placeholder.svg'}
                  alt={`Foto de ${p.name}`}
                  width={80}
                  height={80}
                  className="size-20 rounded-2xl object-cover"
                />
                <div>
                  <p className="flex items-center justify-center gap-1 font-heading text-sm font-bold">
                    {p.name}
                    <BadgeCheck className="size-4 text-primary" />
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {tradeLabels[p.trade as ServiceId] ?? p.trade}
                  </p>
                </div>
                <div className="flex items-center gap-1 text-sm font-semibold">
                  <Star className="size-4 fill-primary text-primary" />
                  {p.rating.toFixed(1)}
                  <span className="font-normal text-muted-foreground">({p.reviewsCount})</span>
                </div>
                <div className="flex flex-col gap-1 text-xs text-muted-foreground">
                  <span className="flex items-center justify-center gap-1">
                    <MapPin className="size-3.5" />
                    {p.city} · {p.yearsExperience} años exp.
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
