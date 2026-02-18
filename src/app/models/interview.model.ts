export type QuestionType = 'technical' | 'behavioral' | 'hr';

export interface TranscriptEntry {
  speaker: 'interviewer' | 'candidate';
  text: string;
  timestamp?: Date;
  type?: QuestionType;
}

export interface SkillMetrics {
  technical: number;
  communication: number;
  problemSolving: number;
  confidence: number;
  codeQuality: number;
}

export interface InterviewSession {
  id: string;
  userId: string;
  interviewType: 'coding' | 'behavioral';
  startedAt: Date;
  endedAt: Date;
  overallScore: number;
  skills: {
    technical: number;
    communication: number;
    problemSolving: number;
    confidence: number;
    codeQuality: number;
  };
}

