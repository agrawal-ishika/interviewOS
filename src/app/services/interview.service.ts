import { Injectable, signal } from '@angular/core';
import { InterviewSession } from '../models/interview.model';

interface TranscriptItem {
  speaker: 'Interviewer' | 'You' | 'AI';
  text: string;
  timestamp: Date;
}

@Injectable({
  providedIn: 'root'
})
export class InterviewService {

  private _transcript = signal<TranscriptItem[]>([]);
  private _aiResponse = signal<string>('');
  private _score = signal<number>(70);
  private startedAt: Date | null = null;
  private codingScore = 72;

  transcript = this._transcript.asReadonly();
  aiResponse = this._aiResponse.asReadonly();
  scoresSignal = this._score.asReadonly();

  constructor() {}

  start() {
    this.startedAt = new Date();
  }

  getScore(): number {
    return this._score();
  }

  /** Example improvement hook */
  improveScore() {
    this._score.update(s => Math.min(100, s + 2));
    this.codingScore = this._score();
  }

  askQuestion(question: string) {
    this._transcript.update(t => [
      ...t,
      { speaker: 'Interviewer', text: question, timestamp: new Date() }
    ]);

    // Mock AI response (replace later)
    const response = 'Consider explaining your approach step-by-step and mention edge cases.';

    this._aiResponse.set(response);

    this._transcript.update(t => [
      ...t,
      { speaker: 'AI', text: response, timestamp: new Date() }
    ]);

    // Mock score improvement
    this._score.update(s => Math.min(100, s + 2));
  }

  buildSession(): InterviewSession {
  if (!this.startedAt) {
    throw new Error('Interview not started');
  }

  return {
    id: crypto.randomUUID(),

    // ✅ REQUIRED BY BACKEND
    userId: 'demo-user',              // replace later with auth user
    interviewType: 'coding',           // or 'behavioral'

    startedAt: this.startedAt,
    endedAt: new Date(),

    overallScore: this.getScore(),

    skills: {
      technical: this.codingScore,
      communication: 70,
      problemSolving: 75,
      confidence: 72,
      codeQuality: this.codingScore
    }
  };
}


}
