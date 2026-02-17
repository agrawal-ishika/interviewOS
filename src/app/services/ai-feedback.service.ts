import { Injectable } from '@angular/core';
import { AIFeedbackSummary } from '../models/ai-feedback.model';
import { AppConfigService } from '../core/config/app-config.service';

@Injectable({
  providedIn: 'root'
})
export class AIFeedbackService {

  constructor(private configService: AppConfigService) {}

    generateFeedback(metrics: any) {
    const cfg = this.configService.config();

    if (!cfg) {
    console.warn('App config not loaded yet');
    return {
      strengths: [],
      weaknesses: [],
      recommendations: []
    };
  }

    const strengths: string[] = [];
    const weaknesses: string[] = [];
    const recommendations: string[] = [];

    Object.keys(metrics).forEach(skill => {
        if (metrics[skill] >= cfg.skillThresholds.strong) {
        strengths.push(cfg.aiFeedbackMessages.strengths[skill]);
        } else if (metrics[skill] < cfg.skillThresholds.weak) {
        weaknesses.push(cfg.aiFeedbackMessages.weaknesses[skill]);
        recommendations.push(cfg.aiFeedbackMessages.recommendations[skill]);
        }
    });

    return { strengths, weaknesses, recommendations };
    }

}
