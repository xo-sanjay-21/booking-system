import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
const prisma = new PrismaClient();

// 🗓️ 1. Admin creates available slots
router.post("/availability", requireAuth, async (req, res) => {
  const { date, from, to } = req.body;
  if (req.user.role !== "ADMIN") {
    return res.status(403).json({ message: "Only admin can create availability" });
  }

  try {
    const slot = await prisma.availability.create({
      data: { date: new Date(date), from, to },
    });
    res.json(slot);
  } catch (err) {
    res.status(500).json({ message: "Error creating slot", error: err.message });
  }
});

// 📆 2. Get all available slots
router.get("/availability", async (req, res) => {
  const today = new Date();
  const slots = await prisma.availability.findMany({
    where: {
      date: {
        gte: today,
      },
    },
    orderBy: { date: "asc" },
  });
  res.json(slots);
});

// 📌 3. User books a slot
router.post("/book", requireAuth, async (req, res) => {
  const { service, date } = req.body;

  try {
    const booking = await prisma.booking.create({
      data: {
        userId: req.user.id,
        service,
        date: new Date(date),
      },
    });

    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: "Booking failed", error: err.message });
  }
});

// ❌ 4. User cancels a booking
router.delete("/cancel/:id", requireAuth, async (req, res) => {
  const { id } = req.params;

  try {
    const booking = await prisma.booking.findUnique({ where: { id: Number(id) } });

    if (!booking || booking.userId !== req.user.id) {
      return res.status(403).json({ message: "Not authorized to cancel this booking" });
    }

    await prisma.booking.delete({ where: { id: Number(id) } });
    res.json({ message: "Booking cancelled" });
  } catch (err) {
    res.status(500).json({ message: "Error cancelling booking", error: err.message });
  }
});

// 📋 5. Get user’s own bookings
router.get("/my-bookings", requireAuth, async (req, res) => {
  const bookings = await prisma.booking.findMany({
    where: { userId: req.user.id },
    orderBy: { date: "asc" },
  });
  res.json(bookings);
});

export default router;
