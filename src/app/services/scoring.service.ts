import { Injectable } from '@angular/core';
import { AppConfigService } from '../core/config/app-config.service';
import { SkillMetrics } from '../models/dashboard.model';

@Injectable({
  providedIn: 'root'
})
export class ScoringService {

  constructor(private config: AppConfigService) {}

  calculateOverallScore(skills: SkillMetrics): number {
    const weights = this.config.config().scoring.weights;

    const score =
      skills.technical * weights.technical +
      skills.communication * weights.communication +
      skills.problemSolving * weights.problemSolving +
      skills.confidence * weights.confidence +
      skills.codeQuality * weights.codeQuality;

    return Math.round(score);
  }
}
