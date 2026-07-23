'use client'

import { useMemo, useState, useTransition } from 'react'
import Image from 'next/image'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  MapPin,
  Star,
  BadgeCheck,
  Clock,
  ShieldCheck,
  RotateCcw,
  CalendarCheck,
  Loader2,
  PartyPopper,
  Phone,
} from 'lucide-react'
import {
  servicios,
  estimarPrecio,
  tradeLabels,
  type ServiceId,
  type Complejidad,
  type Urgencia,
} from '@/lib/data'
import {
  getProfesionalesPorServicio,
  crearSolicitud,
  type ProDTO,
} from '@/app/actions/requests'
import { cn } from '@/lib/utils'

type Phase = 'survey' | 'results' | 'booking' | 'done'

const complejidades: { id: Complejidad; titulo: string; desc: string }[] = [
  { id: 'baja', titulo: 'Sencillo', desc: 'Una avería puntual o pequeña reparación.' },
  { id: 'media', titulo: 'Intermedio', desc: 'Instalación o trabajo de varias horas.' },
  { id: 'alta', titulo: 'Complejo', desc: 'Proyecto grande o que requiere obra.' },
]

const urgencias: { id: Urgencia; titulo: string; desc: string }[] = [
  { id: 'urgente', titulo: 'Es urgente', desc: 'Necesito a alguien hoy mismo.' },
  { id: 'pronto', titulo: 'Esta semana', desc: 'En los próximos días.' },
  { id: 'planificar', titulo: 'Sin prisa', desc: 'Quiero planificarlo con calma.' },
]

const TOTAL_STEPS = 4

function euros(n: number) {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(n)
}

export function SurveyWizard() {
  const [phase, setPhase] = useState<Phase>('survey')
  const [step, setStep] = useState(0)
  const [servicio, setServicio] = useState<ServiceId | null>(null)
  const [complejidad, setComplejidad] = useState<Complejidad | null>(null)
  const [urgencia, setUrgencia] = useState<Urgencia | null>(null)
  const [ciudad, setCiudad] = useState('')

  const [pros, setPros] = useState<ProDTO[]>([])
  const [loadingPros, setLoadingPros] = useState(false)

  const [proSel, setProSel] = useState<ProDTO | null>(null)
  const [nombre, setNombre] = useState('')
  const [telefono, setTelefono] = useState('')
  const [email, setEmail] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [confirmId, setConfirmId] = useState<number | null>(null)
  const [pending, startTransition] = useTransition()

  const servicioSel = servicios.find((s) => s.id === servicio) ?? null

  const banda = useMemo(() => {
    if (!servicio || !complejidad || !urgencia) return null
    return estimarPrecio(servicio, complejidad, urgencia)
  }, [servicio, complejidad, urgencia])

  const puedeAvanzar =
    (step === 0 && !!servicio) ||
    (step === 1 && !!complejidad) ||
    (step === 2 && !!urgencia) ||
    (step === 3 && ciudad.trim().length > 1)

  function irAResultados() {
    if (!servicio) return
    setPhase('results')
    setLoadingPros(true)
    startTransition(async () => {
      try {
        const data = await getProfesionalesPorServicio(servicio)
        setPros(data)
      } finally {
        setLoadingPros(false)
      }
    })
  }

  function siguiente() {
    if (step < TOTAL_STEPS - 1) {
      setStep((s) => s + 1)
    } else {
      irAResultados()
    }
  }

  function abrirReserva(p: ProDTO) {
    setProSel(p)
    setErrorMsg('')
    setPhase('booking')
  }

  function enviarSolicitud() {
    if (!servicio || !complejidad || !urgencia || !banda) return
    if (nombre.trim().length < 2 || telefono.trim().length < 6) {
      setErrorMsg('Introduce tu nombre y un teléfono de contacto válido.')
      return
    }
    setErrorMsg('')
    startTransition(async () => {
      const res = await crearSolicitud({
        service: servicio,
        complexity: complejidad,
        urgency: urgencia,
        location: ciudad,
        customerName: nombre,
        customerPhone: telefono,
        customerEmail: email || undefined,
        professionalId: proSel?.id,
        estimatedMin: banda.min,
        estimatedMax: banda.max,
      })
      if (res.ok) {
        setConfirmId(res.id)
        setPhase('done')
      } else {
        setErrorMsg(res.error)
      }
    })
  }

  function reset() {
    setPhase('survey')
    setStep(0)
    setServicio(null)
    setComplejidad(null)
    setUrgencia(null)
    setCiudad('')
    setPros([])
    setProSel(null)
    setNombre('')
    setTelefono('')
    setEmail('')
    setErrorMsg('')
    setConfirmId(null)
  }

  return (
    <div className="w-full rounded-3xl border border-border bg-card p-5 shadow-xl shadow-secondary/5 sm:p-7">
      {/* Progress (survey only) */}
      {phase === 'survey' && (
        <div className="mb-6">
          <div className="mb-2 flex items-center justify-between text-xs font-medium text-muted-foreground">
            <span className="font-heading text-sm font-semibold text-foreground">
              {step === 0 && '¿Qué necesitas arreglar?'}
              {step === 1 && '¿Cómo de grande es el trabajo?'}
              {step === 2 && '¿Para cuándo lo necesitas?'}
              {step === 3 && '¿Dónde estás?'}
            </span>
            <span>
              Paso {step + 1} de {TOTAL_STEPS}
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary transition-all duration-500 ease-out"
              style={{ width: `${((step + 1) / TOTAL_STEPS) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Step 0: Servicio */}
      {phase === 'survey' && step === 0 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {servicios.map((s) => {
            const activo = servicio === s.id
            const Icon = s.icon
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setServicio(s.id)}
                className={cn(
                  'flex flex-col items-start gap-2 rounded-2xl border p-3 text-left transition-all',
                  activo
                    ? 'border-primary bg-accent ring-2 ring-primary/30'
                    : 'border-border bg-background hover:border-primary/40 hover:bg-accent/40',
                )}
              >
                <span
                  className={cn(
                    'flex size-9 items-center justify-center rounded-xl transition-colors',
                    activo ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground',
                  )}
                >
                  <Icon className="size-5" />
                </span>
                <span className="text-sm font-semibold text-foreground">{s.nombre}</span>
              </button>
            )
          })}
        </div>
      )}

      {/* Step 1: Complejidad */}
      {phase === 'survey' && step === 1 && (
        <div className="flex flex-col gap-3">
          {servicioSel && (
            <div className="mb-1 flex flex-wrap gap-2">
              {servicioSel.ejemplos.map((e) => (
                <span
                  key={e}
                  className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
                >
                  {e}
                </span>
              ))}
            </div>
          )}
          {complejidades.map((c) => (
            <OptionRow
              key={c.id}
              titulo={c.titulo}
              desc={c.desc}
              activo={complejidad === c.id}
              onClick={() => setComplejidad(c.id)}
            />
          ))}
        </div>
      )}

      {/* Step 2: Urgencia */}
      {phase === 'survey' && step === 2 && (
        <div className="flex flex-col gap-3">
          {urgencias.map((u) => (
            <OptionRow
              key={u.id}
              titulo={u.titulo}
              desc={u.desc}
              activo={urgencia === u.id}
              onClick={() => setUrgencia(u.id)}
            />
          ))}
        </div>
      )}

      {/* Step 3: Ubicación */}
      {phase === 'survey' && step === 3 && (
        <div className="flex flex-col gap-4">
          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium text-foreground">Tu ciudad o código postal</span>
            <div className="flex items-center gap-2 rounded-xl border border-border bg-background px-3 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/30">
              <MapPin className="size-5 shrink-0 text-muted-foreground" />
              <input
                value={ciudad}
                onChange={(e) => setCiudad(e.target.value)}
                onKeyDown={(e) => {
                  if (
                    e.key === 'Enter' &&
                    !e.nativeEvent.isComposing &&
                    e.keyCode !== 229 &&
                    puedeAvanzar
                  ) {
                    irAResultados()
                  }
                }}
                placeholder="Ej. Madrid, 28013"
                className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
            </div>
          </label>
          <p className="text-xs text-muted-foreground">
            Usamos tu ubicación solo para encontrar profesionales cercanos. No compartimos tus datos.
          </p>
        </div>
      )}

      {/* Results */}
      {phase === 'results' && banda && servicioSel && (
        <div className="flex flex-col gap-6">
          <div className="rounded-2xl bg-secondary p-5 text-secondary-foreground">
            <p className="text-sm text-secondary-foreground/70">
              Presupuesto orientativo para {servicioSel.nombre.toLowerCase()} en {ciudad || 'tu zona'}
            </p>
            <p className="mt-1 font-heading text-3xl font-extrabold sm:text-4xl">
              {euros(banda.min)} – {euros(banda.max)}
            </p>
            <p className="mt-2 flex items-center gap-1.5 text-xs text-secondary-foreground/60">
              <ShieldCheck className="size-4" />
              Estimación media según trabajos similares. El precio final lo confirma el profesional.
            </p>
          </div>

          <div>
            <h4 className="mb-3 font-heading text-base font-semibold text-foreground">
              Profesionales recomendados cerca de ti
            </h4>

            {loadingPros ? (
              <div className="flex items-center justify-center gap-2 rounded-2xl border border-border bg-background py-10 text-sm text-muted-foreground">
                <Loader2 className="size-4 animate-spin" />
                Buscando profesionales…
              </div>
            ) : pros.length === 0 ? (
              <p className="rounded-2xl border border-border bg-background p-4 text-sm text-muted-foreground">
                Aún no tenemos profesionales de {servicioSel.nombre.toLowerCase()} en tu zona, pero
                déjanos tu solicitud y te avisamos en cuanto haya uno disponible.
              </p>
            ) : (
              <div className="flex flex-col gap-3">
                {pros.map((p) => (
                  <ProCard key={p.id} pro={p} onReservar={() => abrirReserva(p)} />
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <RotateCcw className="size-4" />
            Empezar de nuevo
          </button>
        </div>
      )}

      {/* Booking */}
      {phase === 'booking' && banda && servicioSel && (
        <div className="flex flex-col gap-5">
          <div>
            <h4 className="font-heading text-lg font-bold text-foreground">Confirma tu solicitud</h4>
            <p className="mt-1 text-sm text-muted-foreground">
              {servicioSel.nombre} en {ciudad || 'tu zona'} ·{' '}
              <span className="font-medium text-foreground">
                {euros(banda.min)} – {euros(banda.max)}
              </span>
              {proSel ? (
                <>
                  {' '}
                  · con <span className="font-medium text-foreground">{proSel.name}</span>
                </>
              ) : null}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <Field label="Nombre y apellidos" value={nombre} onChange={setNombre} placeholder="Ej. María López" />
            <Field
              label="Teléfono"
              value={telefono}
              onChange={setTelefono}
              placeholder="Ej. 600 123 456"
              icon={<Phone className="size-5 shrink-0 text-muted-foreground" />}
              inputMode="tel"
            />
            <Field
              label="Email (opcional)"
              value={email}
              onChange={setEmail}
              placeholder="tu@email.com"
              inputMode="email"
            />
          </div>

          {errorMsg && (
            <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">{errorMsg}</p>
          )}

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setPhase('results')}
              className="inline-flex h-11 items-center gap-1.5 rounded-xl px-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-4" />
              Atrás
            </button>
            <button
              type="button"
              onClick={enviarSolicitud}
              disabled={pending}
              className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60 sm:flex-none sm:px-7"
            >
              {pending ? <Loader2 className="size-4 animate-spin" /> : <CalendarCheck className="size-4" />}
              Enviar solicitud
            </button>
          </div>
        </div>
      )}

      {/* Done */}
      {phase === 'done' && (
        <div className="flex flex-col items-center gap-4 py-6 text-center">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-primary/15 text-primary">
            <PartyPopper className="size-7" />
          </span>
          <div>
            <h4 className="font-heading text-xl font-extrabold text-foreground">¡Solicitud enviada!</h4>
            <p className="mt-1 text-sm text-muted-foreground">
              Referencia <span className="font-semibold text-foreground">#{confirmId}</span>. Un
              profesional {proSel ? `(${proSel.name}) ` : ''}se pondrá en contacto contigo muy pronto
              {telefono ? ` en el ${telefono}` : ''}.
            </p>
          </div>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
          >
            <RotateCcw className="size-4" />
            Hacer otra consulta
          </button>
        </div>
      )}

      {/* Nav (survey only) */}
      {phase === 'survey' && (
        <div className="mt-6 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="inline-flex h-11 items-center gap-1.5 rounded-xl px-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground disabled:pointer-events-none disabled:opacity-0"
          >
            <ArrowLeft className="size-4" />
            Atrás
          </button>
          <button
            type="button"
            onClick={siguiente}
            disabled={!puedeAvanzar}
            className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-40 sm:flex-none sm:px-7"
          >
            {step === TOTAL_STEPS - 1 ? 'Ver precio y profesionales' : 'Continuar'}
            <ArrowRight className="size-4" />
          </button>
        </div>
      )}
    </div>
  )
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  icon,
  inputMode,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  icon?: React.ReactNode
  inputMode?: 'tel' | 'email' | 'text'
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-foreground">{label}</span>
      <div className="flex items-center gap-2 rounded-xl border border-border bg-background px-3 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/30">
        {icon}
        <input
          value={value}
          inputMode={inputMode}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
      </div>
    </label>
  )
}

function OptionRow({
  titulo,
  desc,
  activo,
  onClick,
}: {
  titulo: string
  desc: string
  activo: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-all',
        activo
          ? 'border-primary bg-accent ring-2 ring-primary/30'
          : 'border-border bg-background hover:border-primary/40 hover:bg-accent/40',
      )}
    >
      <span>
        <span className="block text-sm font-semibold text-foreground">{titulo}</span>
        <span className="block text-xs text-muted-foreground">{desc}</span>
      </span>
      <span
        className={cn(
          'flex size-6 shrink-0 items-center justify-center rounded-full border transition-all',
          activo ? 'border-primary bg-primary text-primary-foreground' : 'border-border',
        )}
      >
        {activo && <Check className="size-4" />}
      </span>
    </button>
  )
}

function ProCard({ pro, onReservar }: { pro: ProDTO; onReservar: () => void }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-border bg-background p-3">
      <Image
        src={pro.avatarUrl || '/placeholder.svg'}
        alt={`Foto de ${pro.name}`}
        width={56}
        height={56}
        className="size-14 shrink-0 rounded-xl object-cover"
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <p className="truncate text-sm font-semibold text-foreground">{pro.name}</p>
          {pro.verified && <BadgeCheck className="size-4 shrink-0 text-primary" />}
        </div>
        <p className="truncate text-xs text-muted-foreground">
          {tradeLabels[pro.trade as ServiceId] ?? pro.trade} · {pro.city}
        </p>
        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <span className="flex items-center gap-1 font-medium text-foreground">
            <Star className="size-3.5 fill-primary text-primary" />
            {pro.rating.toFixed(1)}
            <span className="font-normal text-muted-foreground">({pro.reviewsCount})</span>
          </span>
          <span className="flex items-center gap-1">
            <Clock className="size-3.5" />
            {pro.availableToday ? 'Disponible hoy' : 'Esta semana'}
          </span>
          <span className="hidden sm:flex items-center gap-1">{pro.yearsExperience} años exp.</span>
        </div>
      </div>
      <button
        type="button"
        onClick={onReservar}
        className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-primary px-3 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
      >
        <CalendarCheck className="size-4" />
        <span className="hidden sm:inline">Reservar</span>
      </button>
    </div>
  )
}
