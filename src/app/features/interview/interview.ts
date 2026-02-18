import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SessionApiService } from '../../services/session-api.service';
import { DashboardService } from '../../services/dashboard.service';
import { InterviewService } from '../../services/interview.service';
@Component({
  selector: 'app-interview',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './interview.html',
  styleUrls: ['./interview.scss']
})
export class InterviewComponent {

  submitting = false;
  error: string | null = null;
  showConfirm = false;

  questionInput = '';

  constructor(
    private interviewService: InterviewService,
    private sessionApi: SessionApiService,
    private dashboard: DashboardService,
    private router: Router
  ) {}

  ngOnInit() {
  this.interviewService.start(); // ✅ THIS WAS MISSING
  }

  get transcript() {
    return this.interviewService.transcript();
  }

  get aiResponse() {
    return this.interviewService.aiResponse();
  }

  get score() {
    return this.interviewService.getScore();
  }

  submitQuestion() {
    if (!this.questionInput) return;
    this.interviewService.askQuestion(this.questionInput);
    this.questionInput = '';
  }

  /** Step 1: Open confirmation */
  openConfirm() {
    // this.error = null;
    this.showConfirm = true;
  }

  /** Step 2: Cancel */
  cancelEnd() {
    console.log('CONFIRM CLICKED');
    this.showConfirm = false;
  }

  /** Step 3: Confirm and call API */
confirmEnd() {
  console.log('CONFIRM CLICKED');

  let session;
  try {
    session = this.interviewService.buildSession();
  } catch (e) {
    console.error('BUILD SESSION FAILED', e);
    this.error = 'Interview data incomplete';
    this.showConfirm = false;
    return;
  }

  console.log('SESSION BUILT', session);

  this.submitting = true;

  this.sessionApi.createSession(session).subscribe({
    next: (saved) => {
      console.log('SESSION SAVED', saved); // ✅ MUST LOG

      this.dashboard.updateFromInterview({
        overallScore: saved.overallScore,
        skills: saved.skills
      });

      this.dashboard.recordSession();

      this.submitting = false;
      this.showConfirm = false;
      this.router.navigate(['/']);
    },
    error: (err) => {
      console.error('SAVE FAILED', err); // ✅ MUST LOG
      this.error = 'Failed to save interview session';
      this.submitting = false;
      this.showConfirm = false;
    }
  });
}



}
