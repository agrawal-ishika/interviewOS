import { Request, Response } from "express";
import { prisma } from "../prisma";

/**
 * Start an interview session
 */
export async function startSession(req: Request, res: Response) {
  const { userId, interviewType } = req.body;

  if (!userId || !interviewType) {
    return res.status(400).json({
      message: "userId and interviewType are required",
    });
  }

  const session = await prisma.interviewSession.create({
    data: {
      interviewType,
    },
  });

  res.status(201).json(session);
}

/**
 * End an interview session
 */
export async function endSession(req: Request, res: Response) {
  const sessionId = req.params.sessionId as string;
  const { overallScore } = req.body;

  const session = await prisma.interviewSession.update({
    where: { id: sessionId },
    data: {
      overallScore,
      endedAt: new Date(),
    },
  });

  res.json(session);
}

/**
 * Get session details
 */
export async function getSession(req: Request, res: Response) {
  const sessionId = req.params.sessionId as string;

  const session = await prisma.interviewSession.findUnique({
    where: { id: sessionId },
    include: {
      codingSessions: true, // ✅ exists on InterviewSession
    },
  });

  if (!session) {
    return res.status(404).json({ message: "Session not found" });
  }

  res.json(session);
}

export async function getLatestSession(req: Request, res: Response) {
  const session = await prisma.interviewSession.findFirst({
    orderBy: {
      createdAt: "desc",
    },
  });

  if (!session) {
    return res.status(404).json({ message: "No sessions found" });
  }

  res.json(session);
}


