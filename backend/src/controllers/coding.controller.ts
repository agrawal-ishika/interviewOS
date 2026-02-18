import { Request, Response } from "express";
import * as CodingService from "../services/coding.service";

export async function submitCodingResult(req: Request, res: Response) {
  const {
    interviewSessionId,
    language,
    languageVersion,
    code,
    executionResult,
    score
  } = req.body;

  if (!interviewSessionId) {
    return res.status(400).json({ message: "interviewSessionId is required" });
  }

  const coding = await CodingService.saveCodingResult({
    interviewSessionId,
    language,
    languageVersion,
    code,
    executionResult,
    score
  });

  res.status(201).json(coding);
}
