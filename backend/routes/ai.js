import { Router } from "express";
import Anthropic from "@anthropic-ai/sdk";
import prisma from "../config/db.js";
import { authenticate } from "../middleware/auth.js";

const router = Router();

function getClient() {
  return new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
}

// POST /api/ai/training-plan — generate AI training plan
router.post("/training-plan", authenticate, async (req, res) => {
  try {
    const { goal, sport, daysPerWeek } = req.body;
    if (!goal) return res.status(400).json({ error: "goal is required" });

    const user = await prisma.user.findUnique({ where: { id: req.user.id } });
    const recentSessions = await prisma.motionSession.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: "desc" },
      take: 5,
    });

    const prompt = `You are a sports performance coach. Generate a structured weekly training plan as JSON.

Athlete profile:
- Name: ${user.name}
- Sport: ${sport || user.sport || "general athletics"}
- Goal: ${goal}
- Days per week: ${daysPerWeek || 4}
- Height: ${user.height || "unknown"} cm, Weight: ${user.weight || "unknown"} kg

Recent motion sessions: ${JSON.stringify(recentSessions.map(s => ({ type: s.sessionType, duration: s.duration, intensity: s.avgIntensity, peakForce: s.peakForce })))}

Return ONLY valid JSON with this structure:
{
  "name": "plan name",
  "goal": "${goal}",
  "weeklyLoad": <total minutes>,
  "difficulty": "beginner|intermediate|advanced",
  "workouts": [{"day": "Monday", "type": "...", "duration": <minutes>, "exercises": [{"name": "...", "sets": N, "reps": N}]}],
  "aiNotes": "brief coaching notes"
}`;

    const client = getClient();
    const message = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1500,
      messages: [{ role: "user", content: prompt }],
    });

    const text = message.content[0].text;
    let planData;
    try {
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      planData = JSON.parse(jsonMatch ? jsonMatch[0] : text);
    } catch {
      return res.status(500).json({ error: "Failed to parse AI response" });
    }

    const plan = await prisma.trainingPlan.create({
      data: {
        userId: req.user.id,
        name: planData.name || `${goal} Plan`,
        goal: planData.goal || goal,
        weeklyLoad: planData.weeklyLoad || 240,
        difficulty: planData.difficulty || "intermediate",
        workouts: planData.workouts || [],
        aiNotes: planData.aiNotes || null,
      },
    });

    res.status(201).json(plan);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to generate training plan" });
  }
});

// POST /api/ai/recovery-insight — generate AI recovery insight
router.post("/recovery-insight", authenticate, async (req, res) => {
  try {
    const recentLogs = await prisma.recoveryLog.findMany({
      where: { userId: req.user.id },
      orderBy: { date: "desc" },
      take: 7,
    });
    if (recentLogs.length === 0) {
      return res.status(400).json({ error: "No recovery data available. Log some recovery data first." });
    }

    const user = await prisma.user.findUnique({ where: { id: req.user.id } });

    const prompt = `You are a sports recovery specialist. Analyze this athlete's recent recovery data and provide actionable insights.

Athlete: ${user.name}, Sport: ${user.sport || "general"}
Recovery logs (last 7 days): ${JSON.stringify(recentLogs.map(l => ({
  date: l.date,
  score: l.recoveryScore,
  sleep: l.sleepHours,
  hrv: l.hrv,
  soreness: l.soreness,
  mood: l.mood,
})))}

Return ONLY valid JSON:
{
  "overallScore": <0-100>,
  "trend": "improving|stable|declining",
  "insights": ["insight 1", "insight 2", "insight 3"],
  "recommendations": ["rec 1", "rec 2", "rec 3"],
  "readinessToTrain": "ready|moderate|rest recommended"
}`;

    const client = getClient();
    const message = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 800,
      messages: [{ role: "user", content: prompt }],
    });

    const text = message.content[0].text;
    let insight;
    try {
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      insight = JSON.parse(jsonMatch ? jsonMatch[0] : text);
    } catch {
      return res.status(500).json({ error: "Failed to parse AI response" });
    }

    res.json(insight);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to generate recovery insight" });
  }
});

// POST /api/ai/gear-analysis — generate AI gear recommendations
router.post("/gear-analysis", authenticate, async (req, res) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.user.id } });
    const sessions = await prisma.motionSession.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: "desc" },
      take: 10,
    });
    const recoveryLogs = await prisma.recoveryLog.findMany({
      where: { userId: req.user.id },
      orderBy: { date: "desc" },
      take: 5,
    });

    const prompt = `You are a sports gear specialist with expertise in biomechanics. Recommend performance gear based on this athlete's data.

Athlete: ${user.name}, Sport: ${user.sport || "general"}, Height: ${user.height || "unknown"}cm, Weight: ${user.weight || "unknown"}kg

Recent motion data: ${JSON.stringify(sessions.map(s => ({ type: s.sessionType, intensity: s.avgIntensity, peakForce: s.peakForce, symmetry: s.strideSymmetry })))}

Recovery trends: ${JSON.stringify(recoveryLogs.map(l => ({ score: l.recoveryScore, soreness: l.soreness })))}

Return ONLY valid JSON array with 3 recommendations:
[{
  "gearType": "shoes|compression_top|compression_bottom|socks|sleeves",
  "gearName": "product name",
  "reason": "why this gear helps",
  "compressionZones": {"calves": "high", "quads": "medium", "ankles": "low"},
  "materialRec": "material suggestion",
  "fitScore": <0-100>
}]`;

    const client = getClient();
    const message = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1200,
      messages: [{ role: "user", content: prompt }],
    });

    const text = message.content[0].text;
    let recs;
    try {
      const jsonMatch = text.match(/\[[\s\S]*\]/);
      recs = JSON.parse(jsonMatch ? jsonMatch[0] : text);
    } catch {
      return res.status(500).json({ error: "Failed to parse AI response" });
    }

    const saved = [];
    for (const r of recs) {
      const rec = await prisma.gearRecommendation.create({
        data: {
          userId: req.user.id,
          gearType: r.gearType || "general",
          gearName: r.gearName || "Performance Gear",
          reason: r.reason || "AI recommended",
          compressionZones: r.compressionZones || null,
          materialRec: r.materialRec || null,
          fitScore: parseFloat(r.fitScore) || 85,
        },
      });
      saved.push(rec);
    }

    res.status(201).json(saved);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to generate gear analysis" });
  }
});

export default router;