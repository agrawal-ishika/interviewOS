
import { Injectable, signal } from '@angular/core';
import { InterviewSession, TranscriptEntry } from '../models/interview.model';
import { DashboardService } from './dashboard.service';
import { AIFeedbackService } from './ai-feedback.service';
import { AppConfigService } from '../core/config/app-config.service';
import { SessionStoreService } from '../core/storage/session-store.service';

@Injectable({
  providedIn: 'root'
})
export class InterviewService {

  // Angular 21 Signals
  transcript = signal<TranscriptEntry[]>([]);
  aiResponse = signal<string>('');
  score = signal<number>(0);
  confidenceScore = signal<number>(0);
  private sessions: InterviewSession[] = [];
  private codingScore = 0;
  private codingFeedback: string[] = [];

  constructor(
    private dashboard: DashboardService,
    private aiFeedback: AIFeedbackService,
    private configService: AppConfigService,
    private store: SessionStoreService
  ) {}

  calculateFinalScore() {
    const newScore = this.score();

    this.dashboard.updateFromInterview({
      overallScore: newScore,
      sessionsCompleted: this.dashboard.stats().sessionsCompleted + 1
    });
  }

  addTranscript(entry: TranscriptEntry) {
  const type = this.detectQuestionType(entry.text);
  this.transcript.update(t => [
    ...t,
    { ...entry, timestamp: new Date(), type }
  ]);
  }

  generateMockAIResponse(question: string) {
    const mockAnswer = `Suggested answer for: "${question}"`;
    this.aiResponse.set(mockAnswer);
  }

  calculateScore(textLength: number) {
  const cfg = this.configService.config().scoring;
  const score = Math.min(textLength / cfg.answerLengthWeight, cfg.maxScore);
  this.score.set(Math.round(score));
}

  resetSession() {
    this.transcript.set([]);
    this.aiResponse.set('');
    this.score.set(0);
  }

  detectQuestionType(question: string) {
  const lower = question.toLowerCase();
  if (lower.includes('algorithm') || lower.includes('optimize') || lower.includes('complexity')) {
    return 'technical';
  }
  if (lower.includes('team') || lower.includes('conflict') || lower.includes('challenge')) {
    return 'behavioral';
  }
  return 'hr';
  }
  
  calculateConfidence() {
  const transcriptLength = this.transcript().length;
  const confidence = Math.min(transcriptLength * 8, 100);
  this.confidenceScore.set(confidence);
  }

  endInterview() {
  const session: InterviewSession = {
    id: crypto.randomUUID(),
    timestamp: new Date(),
    coding: {
      score: this.codingScore,
      feedback: this.codingFeedback
    },
    overallScore: this.codingScore
  };

  this.store.add(session);
}


getLatestSession(): InterviewSession | null {
  return this.sessions[0] ?? null;
}

getAllSessions(): InterviewSession[] {
  return this.sessions;
}

setCodingResult(score: number, feedback: string[]) {
  this.codingScore = score;
  this.codingFeedback = feedback;
}

}
