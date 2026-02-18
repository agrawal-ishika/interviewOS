import { prisma } from "../prisma";

export async function saveCodingResult(params: {
  interviewSessionId: string;
  language?: string;
  languageVersion?: string;
  code?: string;
  executionResult?: string;
  score?: number;
}) {
  return prisma.codingSession.create({
    data: {
      interviewId: params.interviewSessionId,
      language: params.language,
      languageVersion: params.languageVersion,
      code: params.code,
      executionResult: params.executionResult,
      score: params.score
    }
  });
}
