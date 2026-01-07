import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, registerAuthRoutes } from "./replit_integrations/auth";
import { api } from "@shared/routes";
import { z } from "zod";

function calculateCarbon(data: any) {
    let total = 0;
    const breakdown: any = {};
    
    // Transport
    const transportScores: any = { car: 4000, bike: 0, bus: 500, metro: 300 };
    breakdown.transport = transportScores[data.transport] || 2000;
    total += breakdown.transport;

    // Diet
    const dietScores: any = { heavy_meat: 3000, mixed: 1500, veg: 800 };
    breakdown.diet = dietScores[data.diet] || 1500;
    total += breakdown.diet;

    // Energy
    const energyScores: any = { high: 5000, medium: 3000, low: 1500 };
    breakdown.energy = energyScores[data.energy] || 3000;
    total += breakdown.energy;
    
    // Shopping
    const shopScores: any = { high: 4000, medium: 2000, low: 500 };
    breakdown.shopping = shopScores[data.shopping] || 2000;
    total += breakdown.shopping;

    // Credits logic
    let credits = 0;
    if (data.transport === 'bike' || data.transport === 'metro') credits += 50;
    if (data.diet === 'veg') credits += 50;
    if (data.energy === 'low') credits += 50;
    if (data.shopping === 'low') credits += 50;

    return { total, breakdown, credits };
}

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  // Setup Auth FIRST
  await setupAuth(app);
  registerAuthRoutes(app);

  // Profile Create/Update
  app.post(api.profile.create.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).json({ message: "Unauthorized" });
    const user = req.user as any;
    
    try {
        const input = api.profile.create.input.parse(req.body);
        const calcs = calculateCarbon(input);
        const profile = await storage.createOrUpdateProfile(user.claims.sub, input, calcs);
        res.json(profile);
    } catch (e) {
        if (e instanceof z.ZodError) {
             return res.status(400).json({ message: e.errors[0].message });
        }
        res.status(500).json({ message: "Internal Server Error" });
    }
  });

  // Profile Get
  app.get(api.profile.get.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).json({ message: "Unauthorized" });
    const user = req.user as any;
    
    const profile = await storage.getProfile(user.claims.sub);
    if (!profile) return res.status(404).json({ message: "Profile not found" });
    res.json(profile);
  });

  // Mock Scan
  app.post(api.scan.identify.path, async (req, res) => {
      const items = [
          { item: "Beef Burger", co2: 3.5, description: "High impact due to methane." },
          { item: "Plastic Bottle", co2: 0.08, description: "Recycle to save 0.05kg." },
          { item: "Jeans", co2: 33.4, description: "High water usage." },
          { item: "Apple", co2: 0.04, description: "Low impact local fruit." }
      ];
      const random = items[Math.floor(Math.random() * items.length)];
      res.json(random);
  });

  return httpServer;
}
