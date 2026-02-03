import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

// === TABLE DEFINITIONS ===

export const days = pgTable("days", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(), // e.g., "Day 1", "Ngày 1"
  date: timestamp("date"),
  order: integer("order").notNull(), // To keep them sorted
});

export const slots = pgTable("slots", {
  id: serial("id").primaryKey(),
  dayId: integer("day_id").notNull().references(() => days.id),
  time: text("time").notNull(), // e.g., "08:00 - 10:00"
  title: text("title").notNull(), // e.g., "Ăn sáng", "Đi dạo"
  order: integer("order").notNull(),
});

export const options = pgTable("options", {
  id: serial("id").primaryKey(),
  slotId: integer("slot_id").notNull().references(() => slots.id),
  title: text("title").notNull(), // Option name
  description: text("description"),
  locationUrl: text("location_url"), // Google Maps link
  imageUrl: text("image_url"),
  cost: integer("cost").default(0),
  isSelected: boolean("is_selected").default(false),
});

// === RELATIONS ===

export const daysRelations = relations(days, ({ many }) => ({
  slots: many(slots),
}));

export const slotsRelations = relations(slots, ({ one, many }) => ({
  day: one(days, {
    fields: [slots.dayId],
    references: [days.id],
  }),
  options: many(options),
}));

export const optionsRelations = relations(options, ({ one }) => ({
  slot: one(slots, {
    fields: [options.slotId],
    references: [slots.id],
  }),
}));

// === ZOD SCHEMAS ===

export const insertDaySchema = createInsertSchema(days).omit({ id: true });
export const insertSlotSchema = createInsertSchema(slots).omit({ id: true });
export const insertOptionSchema = createInsertSchema(options).omit({ id: true });

export type Day = typeof days.$inferSelect;
export type InsertDay = z.infer<typeof insertDaySchema>;

export type Slot = typeof slots.$inferSelect;
export type InsertSlot = z.infer<typeof insertSlotSchema>;

export type Option = typeof options.$inferSelect;
export type InsertOption = z.infer<typeof insertOptionSchema>;

// === API TYPES ===

export type CreateDayRequest = InsertDay;
export type CreateSlotRequest = InsertSlot;
export type CreateOptionRequest = InsertOption;
export type UpdateOptionRequest = Partial<InsertOption>;

export type DayWithSlots = Day & { slots: (Slot & { options: Option[] })[] };
