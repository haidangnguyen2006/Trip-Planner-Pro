import { db } from "./db";
import {
  days, slots, options,
  type Day, type Slot, type Option,
  type InsertDay, type InsertSlot, type InsertOption
} from "@shared/schema";
import { eq, asc } from "drizzle-orm";

export interface IStorage {
  // Days
  getDays(): Promise<(Day & { slots: (Slot & { options: Option[] })[] })[]>;
  createDay(day: InsertDay): Promise<Day>;
  deleteDay(id: number): Promise<void>;

  // Slots
  createSlot(slot: InsertSlot): Promise<Slot>;
  deleteSlot(id: number): Promise<void>;

  // Options
  createOption(option: InsertOption): Promise<Option>;
  updateOption(id: number, option: Partial<InsertOption>): Promise<Option>;
  deleteOption(id: number): Promise<void>;
  getOption(id: number): Promise<Option | undefined>;
}

export class DatabaseStorage implements IStorage {
  async getDays(): Promise<(Day & { slots: (Slot & { options: Option[] })[] })[]> {
    const allDays = await db.query.days.findMany({
      orderBy: [asc(days.order)],
      with: {
        slots: {
          orderBy: [asc(slots.order)],
          with: {
            options: {
              orderBy: [asc(options.id)]
            }
          }
        }
      }
    });
    return allDays;
  }

  async createDay(day: InsertDay): Promise<Day> {
    const [newDay] = await db.insert(days).values(day).returning();
    return newDay;
  }

  async deleteDay(id: number): Promise<void> {
    // Cascade delete is usually handled by DB, but manual cleanup here for safety if not set up
    // Ideally we rely on ON DELETE CASCADE in schema, but for simple app logic:
    const slotsInDay = await db.select().from(slots).where(eq(slots.dayId, id));
    for (const slot of slotsInDay) {
      await db.delete(options).where(eq(options.slotId, slot.id));
    }
    await db.delete(slots).where(eq(slots.dayId, id));
    await db.delete(days).where(eq(days.id, id));
  }

  async createSlot(slot: InsertSlot): Promise<Slot> {
    const [newSlot] = await db.insert(slots).values(slot).returning();
    return newSlot;
  }

  async deleteSlot(id: number): Promise<void> {
    await db.delete(options).where(eq(options.slotId, id));
    await db.delete(slots).where(eq(slots.id, id));
  }

  async createOption(option: InsertOption): Promise<Option> {
    const [newOption] = await db.insert(options).values(option).returning();
    return newOption;
  }

  async updateOption(id: number, updates: Partial<InsertOption>): Promise<Option> {
    const [updated] = await db.update(options)
      .set(updates)
      .where(eq(options.id, id))
      .returning();
    return updated;
  }

  async deleteOption(id: number): Promise<void> {
    await db.delete(options).where(eq(options.id, id));
  }

  async getOption(id: number): Promise<Option | undefined> {
    const [option] = await db.select().from(options).where(eq(options.id, id));
    return option;
  }
}

export const storage = new DatabaseStorage();
