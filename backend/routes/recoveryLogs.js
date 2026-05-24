import { Router } from "express";
import prisma from "../config/db.js";
import { authenticate } from "../middleware/auth.js";

const router = Router();

// GET /api/recovery-logs
router.get("/", authenticate, async (req, res) => {
  try {
    const logs = await prisma.recoveryLog.findMany({
      where: { userId: req.user.id },
      orderBy: { date: "desc" },
      take: 30,
    });
    res.json(logs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch recovery logs" });
  }
});

// POST /api/recovery-logs
router.post("/", authenticate, async (req, res) => {
  try {
    const { date, recoveryScore, sleepHours, hrv, soreness, mood, notes } = req.body;
    if (!date || recoveryScore == null || sleepHours == null || soreness == null || mood == null) {
      return res.status(400).json({ error: "date, recoveryScore, sleepHours, soreness, and mood are required" });
    }
    const log = await prisma.recoveryLog.create({
      data: {
        userId: req.user.id,
        date: new Date(date),
        recoveryScore: parseFloat(recoveryScore),
        sleepHours: parseFloat(sleepHours),
        hrv: hrv ? parseFloat(hrv) : null,
        soreness: parseInt(soreness, 10),
        mood: parseInt(mood, 10),
        notes: notes || null,
      },
    });
    res.status(201).json(log);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create recovery log" });
  }
});

// GET /api/recovery-logs/:id
router.get("/:id", authenticate, async (req, res) => {
  try {
    const log = await prisma.recoveryLog.findFirst({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!log) return res.status(404).json({ error: "Log not found" });
    res.json(log);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch log" });
  }
});

// DELETE /api/recovery-logs/:id
router.delete("/:id", authenticate, async (req, res) => {
  try {
    const log = await prisma.recoveryLog.findFirst({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!log) return res.status(404).json({ error: "Log not found" });
    await prisma.recoveryLog.delete({ where: { id: log.id, userId: req.user.id } });
    res.json({ message: "Log deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete log" });
  }
});

export default router;