import { pgTable, varchar, timestamp, pgEnum, uuid } from 'drizzle-orm/pg-core';

export const roleEnum = pgEnum('role', ['admin', 'seller', 'buyer']);
export const activeEnum = pgEnum('is_active', ['0', '1']);
export const deletedEnum = pgEnum('is_deleted', ['0', '1']);

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  password: varchar('password', { length: 255 }).notNull(),
  firstName: varchar('first_name', { length: 100 }).notNull(),
  lastName: varchar('last_name', { length: 100 }).notNull(),
  role: roleEnum('role').notNull().default('buyer'),
  isActive: activeEnum('is_active').notNull().default('1'),
  isDeleted: deletedEnum('is_deleted').notNull().default('0'),
  deletedAt: timestamp('deleted_at'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});