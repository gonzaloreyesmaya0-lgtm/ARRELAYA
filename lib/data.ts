import {
  Droplets,
  Zap,
  PaintRoller,
  Hammer,
  Snowflake,
  Wrench,
  type LucideIcon,
} from 'lucide-react'

export type ServiceId =
  | 'fontaneria'
  | 'electricidad'
  | 'pintura'
  | 'reformas'
  | 'climatizacion'
  | 'cerrajeria'

export type Service = {
  id: ServiceId
  nombre: string
  icon: LucideIcon
  descripcion: string
  ejemplos: string[]
}

export const servicios: Service[] = [
  {
    id: 'fontaneria',
    nombre: 'Fontanería',
    icon: Droplets,
    descripcion: 'Fugas, grifos, desatascos, calentadores y sanitarios.',
    ejemplos: ['Fuga de agua', 'Cambiar grifo', 'Desatascar tubería', 'Avería calentador'],
  },
  {
    id: 'electricidad',
    nombre: 'Electricidad',
    icon: Zap,
    descripcion: 'Cuadros, enchufes, iluminación y averías eléctricas.',
    ejemplos: ['Se va la luz', 'Instalar enchufe', 'Cambiar cuadro', 'Poner lámpara'],
  },
  {
    id: 'pintura',
    nombre: 'Pintura',
    icon: PaintRoller,
    descripcion: 'Pintar habitaciones, fachadas y tratamiento de humedades.',
    ejemplos: ['Pintar salón', 'Pintar piso entero', 'Quitar gotelé', 'Tratar humedad'],
  },
  {
    id: 'reformas',
    nombre: 'Reformas',
    icon: Hammer,
    descripcion: 'Baños, cocinas, albañilería y pequeñas obras.',
    ejemplos: ['Reformar baño', 'Alicatar cocina', 'Tirar tabique', 'Solar suelo'],
  },
  {
    id: 'climatizacion',
    nombre: 'Climatización',
    icon: Snowflake,
    descripcion: 'Aire acondicionado, calderas y radiadores.',
    ejemplos: ['Instalar aire', 'Revisar caldera', 'Recargar gas', 'Purgar radiadores'],
  },
  {
    id: 'cerrajeria',
    nombre: 'Cerrajería',
    icon: Wrench,
    descripcion: 'Cerraduras, puertas blindadas y aperturas.',
    ejemplos: ['Cambiar cerradura', 'Puerta bloqueada', 'Bombín antirrobo', 'Copia de llaves'],
  },
]

export const tradeLabels: Record<ServiceId, string> = {
  fontaneria: 'Fontanería',
  electricidad: 'Electricidad',
  pintura: 'Pintura',
  reformas: 'Reformas',
  climatizacion: 'Climatización',
  cerrajeria: 'Cerrajería',
}

export type Complejidad = 'baja' | 'media' | 'alta'
export type Urgencia = 'urgente' | 'pronto' | 'planificar'

// Horquillas de precio orientativas (€) por servicio y complejidad
type PriceBand = { min: number; max: number }
export const precios: Record<ServiceId, Record<Complejidad, PriceBand>> = {
  fontaneria: { baja: { min: 60, max: 120 }, media: { min: 120, max: 280 }, alta: { min: 280, max: 650 } },
  electricidad: { baja: { min: 70, max: 130 }, media: { min: 130, max: 320 }, alta: { min: 320, max: 900 } },
  pintura: { baja: { min: 150, max: 350 }, media: { min: 350, max: 900 }, alta: { min: 900, max: 2500 } },
  reformas: { baja: { min: 400, max: 1200 }, media: { min: 1200, max: 4500 }, alta: { min: 4500, max: 15000 } },
  climatizacion: { baja: { min: 80, max: 180 }, media: { min: 180, max: 550 }, alta: { min: 550, max: 1800 } },
  cerrajeria: { baja: { min: 55, max: 110 }, media: { min: 110, max: 250 }, alta: { min: 250, max: 600 } },
}

// Estimación de precio orientativa con recargo por urgencia (redondeado a 5 €)
export function estimarPrecio(
  service: ServiceId,
  complexity: Complejidad,
  urgency: Urgencia,
): { min: number; max: number } {
  const band = precios[service][complexity]
  const factor = urgency === 'urgente' ? 1.25 : urgency === 'pronto' ? 1.1 : 1
  return {
    min: Math.round((band.min * factor) / 5) * 5,
    max: Math.round((band.max * factor) / 5) * 5,
  }
}
