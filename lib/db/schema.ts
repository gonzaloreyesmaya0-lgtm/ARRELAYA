import {
  boolean,
  integer,
  numeric,
  pgTable,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core'

export const professionals = pgTable('professionals', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  trade: text('trade').notNull(),
  city: text('city').notNull(),
  province: text('province').notNull(),
  rating: numeric('rating', { precision: 2, scale: 1 }).notNull().default('5.0'),
  reviewsCount: integer('reviews_count').notNull().default(0),
  yearsExperience: integer('years_experience').notNull().default(1),
  verified: boolean('verified').notNull().default(true),
  availableToday: boolean('available_today').notNull().default(false),
  hourlyRate: integer('hourly_rate').notNull().default(40),
  avatarUrl: text('avatar_url'),
  bio: text('bio'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
})

export const serviceRequests = pgTable('service_requests', {
  id: serial('id').primaryKey(),
  service: text('service').notNull(),
  complexity: text('complexity').notNull(),
  urgency: text('urgency').notNull(),
  location: text('location').notNull(),
  description: text('description'),
  customerName: text('customer_name').notNull(),
  customerPhone: text('customer_phone').notNull(),
  customerEmail: text('customer_email'),
  professionalId: integer('professional_id'),
  estimatedMin: integer('estimated_min').notNull(),
  estimatedMax: integer('estimated_max').notNull(),
  status: text('status').notNull().default('nueva'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
})

export type Professional = typeof professionals.$inferSelect
export type ServiceRequest = typeof serviceRequests.$inferSelect
