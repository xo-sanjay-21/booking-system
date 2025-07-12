import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { requireAuth, requireAdmin } from "../middleware/auth.js";

const router = Router();
const prisma = new PrismaClient();

// Admin creates availability
router.post("/", requireAuth, requireAdmin, async (req, res) => {
  const { date, from, to } = req.body;

  try {
    const slot = await prisma.availability.create({
      data: { date, from, to },
    });
    res.status(201).json(slot);
  } catch (error) {
    console.error("Create slot error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
