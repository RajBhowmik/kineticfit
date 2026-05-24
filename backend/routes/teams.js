import { Router } from "express";
import crypto from "crypto";
import prisma from "../config/db.js";
import { authenticate } from "../middleware/auth.js";

const router = Router();

// GET /api/teams
router.get("/", authenticate, async (req, res) => {
  try {
    const memberships = await prisma.teamMember.findMany({
      where: { userId: req.user.id },
      include: {
        team: {
          include: { _count: { select: { members: true } } },
        },
      },
    });
    const teams = memberships.map((m) => ({
      ...m.team,
      memberCount: m.team._count.members,
      myRole: m.role,
    }));
    res.json(teams);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch teams" });
  }
});

// POST /api/teams
router.post("/", authenticate, async (req, res) => {
  try {
    const { name, sport } = req.body;
    if (!name || !sport) {
      return res.status(400).json({ error: "name and sport are required" });
    }
    const code = crypto.randomBytes(4).toString("hex").toUpperCase();
    const team = await prisma.team.create({
      data: {
        name,
        sport,
        code,
        ownerId: req.user.id,
        members: {
          create: { userId: req.user.id, role: "owner" },
        },
      },
    });
    res.status(201).json(team);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create team" });
  }
});

// POST /api/teams/join
router.post("/join", authenticate, async (req, res) => {
  try {
    const { code } = req.body;
    if (!code) return res.status(400).json({ error: "Team code is required" });
    const team = await prisma.team.findUnique({ where: { code } });
    if (!team) return res.status(404).json({ error: "Team not found" });
    const existing = await prisma.teamMember.findUnique({
      where: { teamId_userId: { teamId: team.id, userId: req.user.id } },
    });
    if (existing) return res.status(409).json({ error: "Already a member" });
    await prisma.teamMember.create({
      data: { teamId: team.id, userId: req.user.id, role: "member" },
    });
    res.json({ message: "Joined team", team });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to join team" });
  }
});

// GET /api/teams/:id
router.get("/:id", authenticate, async (req, res) => {
  try {
    const membership = await prisma.teamMember.findUnique({
      where: { teamId_userId: { teamId: req.params.id, userId: req.user.id } },
    });
    if (!membership) return res.status(403).json({ error: "Not a team member" });
    const team = await prisma.team.findFirst({
      where: { id: req.params.id, userId: req.user.id },
      include: {
        members: {
          include: {
            user: { select: { id: true, name: true, email: true, sport: true } },
          },
        },
      },
    });
    res.json(team);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch team" });
  }
});

// DELETE /api/teams/:id
router.delete("/:id", authenticate, async (req, res) => {
  try {
    const team = await prisma.team.findFirst({
      where: { id: req.params.id, ownerId: req.user.id, userId: req.user.id },
    });
    if (!team) return res.status(404).json({ error: "Team not found or not owner" });
    await prisma.team.delete({ where: { id: team.id, userId: req.user.id } });
    res.json({ message: "Team deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete team" });
  }
});

export default router;