import { pgTable, text, timestamp, varchar, pgEnum } from 'drizzle-orm/pg-core'

export const priorityEnum = pgEnum('priority', ['LOW', 'MEDIUM', 'HIGH', 'URGENT'])
export const statusEnum = pgEnum('status', ['OPEN', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'])

export const repairOrders = pgTable('repair_orders', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  title: varchar('title', { length: 255 }).notNull(),
  description: text('description').notNull(),
  location: varchar('location', { length: 255 }).notNull(),
  priority: priorityEnum('priority').notNull(),
  status: statusEnum('status').notNull().default('OPEN'),
  dueDate: timestamp('due_date', { mode: 'date' }).notNull(),
  completedAt: timestamp('completed_at', { mode: 'date' }),
  createdAt: timestamp('created_at', { mode: 'date' }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { mode: 'date' }).notNull().defaultNow(),
})

export type RepairOrder = typeof repairOrders.$inferSelect
export type NewRepairOrder = typeof repairOrders.$inferInsert
