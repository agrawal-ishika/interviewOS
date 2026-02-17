import { Injectable } from '@angular/core';
import { DashboardService } from './dashboard.service';

@Injectable({ providedIn: 'root' })
export class CodeEvaluationService {

  constructor(private dashboard: DashboardService) {}

  evaluate(code: string) {
    return {
      correctness: 8,
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      readability: 7,
      feedback: 'Good solution. Could optimize space.'
    };
  }

  submit(code: string) {
    const score = 82; // mock AI score

    return score;
  }
}
