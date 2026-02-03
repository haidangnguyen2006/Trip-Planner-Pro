import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { options } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // === Days ===
  app.get(api.days.list.path, async (req, res) => {
    const days = await storage.getDays();
    res.json(days);
  });

  app.post(api.days.create.path, async (req, res) => {
    try {
      const input = api.days.create.input.parse(req.body);
      const day = await storage.createDay(input);
      res.status(201).json(day);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  app.delete(api.days.delete.path, async (req, res) => {
    await storage.deleteDay(Number(req.params.id));
    res.sendStatus(204);
  });

  // === Slots ===
  app.post(api.slots.create.path, async (req, res) => {
    try {
      const input = api.slots.create.input.parse(req.body);
      const slot = await storage.createSlot(input);
      res.status(201).json(slot);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  app.delete(api.slots.delete.path, async (req, res) => {
    await storage.deleteSlot(Number(req.params.id));
    res.sendStatus(204);
  });

  // === Options ===
  app.post(api.options.create.path, async (req, res) => {
    try {
      const input = api.options.create.input.parse(req.body);
      const option = await storage.createOption(input);
      res.status(201).json(option);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  app.put(api.options.update.path, async (req, res) => {
    try {
      const input = api.options.update.input.parse(req.body);
      const option = await storage.updateOption(Number(req.params.id), input);
      res.json(option);
    } catch (err) {
       if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      // Handle not found implicitly by return or add check
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.delete(api.options.delete.path, async (req, res) => {
    await storage.deleteOption(Number(req.params.id));
    res.sendStatus(204);
  });

  app.patch(api.options.toggleSelection.path, async (req, res) => {
    const id = Number(req.params.id);
    const existing = await storage.getOption(id);
    if (!existing) return res.status(404).json({ message: "Option not found" });
    
    const updated = await storage.updateOption(id, { isSelected: !existing.isSelected });
    res.json(updated);
  });

  // Seed Data if Empty
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingDays = await storage.getDays();
  if (existingDays.length === 0) {
    console.log("Seeding database...");
    
    // Create Days
    const day1 = await storage.createDay({ name: "Ngày 1: Khởi hành & Vui chơi", order: 1 });
    const day2 = await storage.createDay({ name: "Ngày 2: Khám phá & Ăn uống", order: 2 });
    const day3 = await storage.createDay({ name: "Ngày 3: Thư giãn & Về nhà", order: 3 });

    // Day 1 Slots
    const d1s1 = await storage.createSlot({ dayId: day1.id, time: "08:00 - 12:00", title: "Di chuyển & Check-in", order: 1 });
    const d1s2 = await storage.createSlot({ dayId: day1.id, time: "12:00 - 14:00", title: "Ăn trưa", order: 2 });
    const d1s3 = await storage.createSlot({ dayId: day1.id, time: "15:00 - 18:00", title: "Hoạt động chiều", order: 3 });
    const d1s4 = await storage.createSlot({ dayId: day1.id, time: "19:00 - 22:00", title: "Ăn tối lãng mạn", order: 4 });

    // Options for Day 1
    await storage.createOption({ 
      slotId: d1s1.id, 
      title: "Xe Limousine", 
      description: "Đón tại nhà, êm ái, mát mẻ.", 
      cost: 500000,
      isSelected: true 
    });
    await storage.createOption({ 
      slotId: d1s1.id, 
      title: "Xe tự lái", 
      description: "Thoải mái giờ giấc, hơi mệt xíu.", 
      cost: 300000 
    });

    await storage.createOption({
      slotId: d1s2.id,
      title: "Nhà hàng Biển Xanh",
      description: "Hải sản tươi sống, view biển.",
      locationUrl: "https://maps.google.com",
      cost: 1000000,
      isSelected: true
    });

    await storage.createOption({
      slotId: d1s2.id,
      title: "Cơm Niêu Quê Hương",
      description: "Ấm cúng, món ăn gia đình.",
      cost: 400000
    });
    
     // Day 2 Slots
    const d2s1 = await storage.createSlot({ dayId: day2.id, time: "09:00 - 12:00", title: "Tham quan địa điểm nổi tiếng", order: 1 });
    await storage.createOption({
        slotId: d2s1.id,
        title: "Vườn hoa thành phố",
        description: "Chụp ảnh sống ảo cực đẹp.",
        cost: 100000
    });

    console.log("Seeding complete!");
  }
}
