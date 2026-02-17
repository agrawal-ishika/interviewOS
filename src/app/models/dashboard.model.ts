import { AIFeedbackSummary } from "./ai-feedback.model";

export interface SkillMetrics {
  technical: number;
  communication: number;
  problemSolving: number;
  confidence: number;
  codeQuality: number;
}

export interface DashboardStats {
  overallScore: number;
  skills: SkillMetrics;
  sessionsCompleted: number;
  lastUpdated: Date;
  feedback?: AIFeedbackSummary;
  history: SessionSnapshot[];
}

export interface SessionSnapshot {
  date: Date;
  overallScore: number;
  skills: SkillMetrics;
  feedbackSummary?: {
    strengths: string[];
    weaknesses: string[];
  };
}

