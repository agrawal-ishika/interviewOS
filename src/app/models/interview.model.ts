import { SkillMetrics } from "./dashboard.model";

export type QuestionType = 'technical' | 'behavioral' | 'hr';

export interface TranscriptEntry {
  speaker: 'interviewer' | 'candidate';
  text: string;
  timestamp?: Date;
  type?: QuestionType;
}

export interface InterviewSession {
  id: string;
  timestamp?: Date;

  overallScore: number;
  // skills: SkillMetrics;

  // feedbackSummary: {
  //   strengths: string[];
  //   weaknesses: string[];
  //   recommendations: string[];
  // }
  coding: {
    score: number;
    feedback: string[];
  };
}
