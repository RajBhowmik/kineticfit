import { Router } from "express";
import prisma from "../config/db.js";
import { authenticate } from "../middleware/auth.js";

const router = Router();

// GET /api/training-plans
router.get("/", authenticate, async (req, res) => {
  try {
    const plans = await prisma.trainingPlan.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: "desc" },
    });
    res.json(plans);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch training plans" });
  }
});

// POST /api/training-plans
router.post("/", authenticate, async (req, res) => {
  try {
    const { name, goal, weeklyLoad, difficulty, workouts, aiNotes } = req.body;
    if (!name || !goal || !weeklyLoad || !difficulty) {
      return res.status(400).json({ error: "name, goal, weeklyLoad, and difficulty are required" });
    }
    const plan = await prisma.trainingPlan.create({
      data: {
        userId: req.user.id,
        name,
        goal,
        weeklyLoad: parseInt(weeklyLoad, 10),
        difficulty,
        workouts: workouts || [],
        aiNotes: aiNotes || null,
      },
    });
    res.status(201).json(plan);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create training plan" });
  }
});

// GET /api/training-plans/:id
router.get("/:id", authenticate, async (req, res) => {
  try {
    const plan = await prisma.trainingPlan.findFirst({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!plan) return res.status(404).json({ error: "Plan not found" });
    res.json(plan);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch plan" });
  }
});

// PUT /api/training-plans/:id
router.put("/:id", authenticate, async (req, res) => {
  try {
    const existing = await prisma.trainingPlan.findFirst({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!existing) return res.status(404).json({ error: "Plan not found" });

    const { name, goal, weeklyLoad, difficulty, workouts, aiNotes, active } = req.body;
    const plan = await prisma.trainingPlan.update({
      where: { id: existing.id },
      data: {
        name: name ?? existing.name,
        goal: goal ?? existing.goal,
        weeklyLoad: weeklyLoad ? parseInt(weeklyLoad, 10) : existing.weeklyLoad,
        difficulty: difficulty ?? existing.difficulty,
        workouts: workouts ?? existing.workouts,
        aiNotes: aiNotes !== undefined ? aiNotes : existing.aiNotes,
        active: active !== undefined ? active : existing.active,
      },
    });
    res.json(plan);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update plan" });
  }
});

// DELETE /api/training-plans/:id
router.delete("/:id", authenticate, async (req, res) => {
  try {
    const plan = await prisma.trainingPlan.findFirst({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!plan) return res.status(404).json({ error: "Plan not found" });
    await prisma.trainingPlan.delete({ where: { id: plan.id, userId: req.user.id } });
    res.json({ message: "Plan deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete plan" });
  }
});

export default router;