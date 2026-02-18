import { Router } from "express";
import { prisma } from "../prisma";

const router = Router();

/**
 * Create user
 */
router.post("/", async (req, res) => {
  const { email, name } = req.body;

  if (!email) {
    return res.status(400).json({ message: "email is required" });
  }

  const user = await prisma.user.create({
    data: { email, name },
  });

  res.status(201).json(user);
});

/**
 * Get user by id
 */
router.get("/:userId", async (req, res) => {
  const userId = req.params.userId as string;

  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
});

export default router;
