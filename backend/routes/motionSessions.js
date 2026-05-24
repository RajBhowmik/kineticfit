import { Router } from "express";
import prisma from "../config/db.js";
import { authenticate } from "../middleware/auth.js";

const router = Router();

// GET /api/motion-sessions
router.get("/", authenticate, async (req, res) => {
  try {
    const sessions = await prisma.motionSession.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: "desc" },
      take: 50,
    });
    res.json(sessions);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch sessions" });
  }
});

// POST /api/motion-sessions
router.post("/", authenticate, async (req, res) => {
  try {
    const { sessionType, duration, avgIntensity, peakForce, strideSymmetry, jointAngles, notes } = req.body;
    if (!sessionType || !duration || avgIntensity == null || peakForce == null) {
      return res.status(400).json({ error: "sessionType, duration, avgIntensity, and peakForce are required" });
    }
    const session = await prisma.motionSession.create({
      data: {
        userId: req.user.id,
        sessionType,
        duration: parseInt(duration, 10),
        avgIntensity: parseFloat(avgIntensity),
        peakForce: parseFloat(peakForce),
        strideSymmetry: strideSymmetry ? parseFloat(strideSymmetry) : null,
        jointAngles: jointAngles || null,
        notes: notes || null,
      },
    });
    res.status(201).json(session);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create session" });
  }
});

// GET /api/motion-sessions/:id
router.get("/:id", authenticate, async (req, res) => {
  try {
    const session = await prisma.motionSession.findFirst({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!session) return res.status(404).json({ error: "Session not found" });
    res.json(session);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch session" });
  }
});

// DELETE /api/motion-sessions/:id
router.delete("/:id", authenticate, async (req, res) => {
  try {
    const session = await prisma.motionSession.findFirst({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!session) return res.status(404).json({ error: "Session not found" });
    await prisma.motionSession.delete({ where: { id: session.id, userId: req.user.id } });
    res.json({ message: "Session deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete session" });
  }
});

export default router;