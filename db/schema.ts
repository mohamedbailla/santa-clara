import {
  pgTable,
  text,
  integer,
  timestamp,
  serial,
  pgEnum,
} from "drizzle-orm/pg-core";

// ── Reservation status enum ──────────────────────────────────
export const reservationStatusEnum = pgEnum("reservation_status", [
  "pending",
  "confirmed",
  "cancelled",
  "deleted",
]);

// ── Reservations ─────────────────────────────────────────────
export const reservations = pgTable("reservations", {
  id: serial("id").primaryKey(),
  // Customer
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  // Booking
  date: text("date").notNull(), // "YYYY-MM-DD"
  time: text("time").notNull(), // "HH:MM"
  guests: integer("guests").notNull(),
  // Extra
  specialRequests: text("special_requests"),
  occasion: text("occasion"), // birthday | anniversary | other | null
  // Meta
  status: reservationStatusEnum("status").notNull().default("pending"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export type Reservation = typeof reservations.$inferSelect;
export type NewReservation = typeof reservations.$inferInsert;
