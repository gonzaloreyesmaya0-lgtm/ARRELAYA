'use server'

import { db } from '@/lib/db'
import { professionals, serviceRequests } from '@/lib/db/schema'
import { desc, eq } from 'drizzle-orm'

export type ProDTO = {
  id: number
  name: string
  trade: string
  city: string
  province: string
  rating: number
  reviewsCount: number
  yearsExperience: number
  verified: boolean
  availableToday: boolean
  hourlyRate: number
  avatarUrl: string | null
  bio: string | null
}

function mapPro(r: typeof professionals.$inferSelect): ProDTO {
  return {
    id: r.id,
    name: r.name,
    trade: r.trade,
    city: r.city,
    province: r.province,
    rating: Number(r.rating),
    reviewsCount: r.reviewsCount,
    yearsExperience: r.yearsExperience,
    verified: r.verified,
    availableToday: r.availableToday,
    hourlyRate: r.hourlyRate,
    avatarUrl: r.avatarUrl,
    bio: r.bio,
  }
}

export async function getProfesionalesPorServicio(service: string): Promise<ProDTO[]> {
  const rows = await db
    .select()
    .from(professionals)
    .where(eq(professionals.trade, service))
    .orderBy(desc(professionals.availableToday), desc(professionals.rating))
    .limit(6)

  return rows.map(mapPro)
}

export async function getProfesionalesDestacados(): Promise<ProDTO[]> {
  const rows = await db
    .select()
    .from(professionals)
    .orderBy(desc(professionals.rating), desc(professionals.reviewsCount))
    .limit(6)

  return rows.map(mapPro)
}

export type CrearSolicitudInput = {
  service: string
  complexity: string
  urgency: string
  location: string
  description?: string
  customerName: string
  customerPhone: string
  customerEmail?: string
  professionalId?: number
  estimatedMin: number
  estimatedMax: number
}

export async function crearSolicitud(input: CrearSolicitudInput) {
  if (!input.customerName?.trim() || !input.customerPhone?.trim()) {
    return { ok: false as const, error: 'Nombre y teléfono son obligatorios.' }
  }

  const [row] = await db
    .insert(serviceRequests)
    .values({
      service: input.service,
      complexity: input.complexity,
      urgency: input.urgency,
      location: input.location,
      description: input.description ?? null,
      customerName: input.customerName.trim(),
      customerPhone: input.customerPhone.trim(),
      customerEmail: input.customerEmail?.trim() || null,
      professionalId: input.professionalId ?? null,
      estimatedMin: input.estimatedMin,
      estimatedMax: input.estimatedMax,
    })
    .returning({ id: serviceRequests.id })

  return { ok: true as const, id: row.id }
}
