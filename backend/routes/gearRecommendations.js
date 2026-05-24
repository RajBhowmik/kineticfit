import { Router } from "express";
import prisma from "../config/db.js";
import { authenticate } from "../middleware/auth.js";

const router = Router();

// GET /api/gear-recommendations
router.get("/", authenticate, async (req, res) => {
  try {
    const recs = await prisma.gearRecommendation.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: "desc" },
      take: 20,
    });
    res.json(recs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch recommendations" });
  }
});

// POST /api/gear-recommendations (manual create)
router.post("/", authenticate, async (req, res) => {
  try {
    const { gearType, gearName, reason, compressionZones, materialRec, fitScore } = req.body;
    if (!gearType || !gearName || !reason || fitScore == null) {
      return res.status(400).json({ error: "gearType, gearName, reason, and fitScore are required" });
    }
    const rec = await prisma.gearRecommendation.create({
      data: {
        userId: req.user.id,
        gearType,
        gearName,
        reason,
        compressionZones: compressionZones || null,
        materialRec: materialRec || null,
        fitScore: parseFloat(fitScore),
      },
    });
    res.status(201).json(rec);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create recommendation" });
  }
});

export default router;