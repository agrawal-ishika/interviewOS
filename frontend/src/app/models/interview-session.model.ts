export interface InterviewSession {
  id: string;
  timestamp: Date;
  coding: {
    score: number;
    feedback: string[];
  };
  overallScore: number;
}
