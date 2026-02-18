import { Injectable, signal } from '@angular/core';
import { DashboardStats } from '../models/dashboard.model';
import { AIFeedbackSummary } from '../models/ai-feedback.model';
import { AppConfigService } from '../core/config/app-config.service';
import { SessionStoreService } from '../core/storage/session-store.service';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private baseUrl = 'http://localhost:3001/api/sessions';

  constructor(
    private configService: AppConfigService,
    private store: SessionStoreService,
    private http: HttpClient
  ) {}

  stats = signal<DashboardStats>({
    overallScore: 78,
    sessionsCompleted: 4,
    lastUpdated: new Date(),
    skills: {
      technical: 80,
      communication: 72,
      problemSolving: 75,
      confidence: 70,
      codeQuality: 82
    },
    history: []
  });

  updateFromInterview(data: Partial<DashboardStats>) {
    this.stats.update(current => ({
      ...current,
      ...data,
      lastUpdated: new Date()
    }));
  }

  updateFeedback(feedback: AIFeedbackSummary) {
    this.stats.update(current => ({
      ...current,
      feedback,
      lastUpdated: new Date()
    }));
  }

  recordSession() {
    const current = this.stats();

    const snapshot = {
      date: new Date(),
      overallScore: current.overallScore,
      skills: { ...current.skills },
      feedbackSummary: current.feedback
        ? {
            strengths: current.feedback.strengths.slice(0, 2),
            weaknesses: current.feedback.weaknesses.slice(0, 2)
          }
        : undefined
    };

    this.stats.update(s => ({
      ...s,
      history: [...s.history, snapshot]
    }));
  }

  getTrends() {
    const history = this.stats().history;
    if (history.length < 2) return null;

    const latest = history[history.length - 1];
    const previous = history[history.length - 2];

    return {
      overallDelta: latest.overallScore - previous.overallScore,
      skillDelta: {
        technical: latest.skills.technical - previous.skills.technical,
        communication: latest.skills.communication - previous.skills.communication,
        problemSolving: latest.skills.problemSolving - previous.skills.problemSolving,
        confidence: latest.skills.confidence - previous.skills.confidence,
        codeQuality: latest.skills.codeQuality - previous.skills.codeQuality
      }
    };
  }

  getTrendInsight() {
    const trends = this.getTrends();
    if (!trends) return '';

    const cfg = this.configService.config().trendInsights;

    if (trends.overallDelta > 0) return cfg.improved;
    if (trends.overallDelta < 0) return cfg.declined;
    return cfg.stable;
  }

  get sessions() {
    return this.store.getAll();
  }

  getLatestSession() {
    return this.http.get(`${this.baseUrl}/latest`);
  }
}
