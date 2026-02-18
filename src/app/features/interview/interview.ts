import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InterviewService } from '../../services/interview.service';
import { FormsModule } from '@angular/forms';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog';
import { Router } from '@angular/router';

@Component({
  selector: 'app-interview',
  standalone: true,
  imports: [CommonModule, FormsModule, ConfirmDialogComponent],
  templateUrl: './interview.html',
  styleUrls: ['./interview.scss']
})
export class InterviewComponent {

  questionInput = '';
  showConfirm = false;

  constructor(
    public interviewService: InterviewService,
    private router: Router
  ) {}

  submitQuestion() {
    if (!this.questionInput.trim()) return;

    this.interviewService.addTranscript({
      speaker: 'interviewer',
      text: this.questionInput
    });

    this.interviewService.generateMockAIResponse(this.questionInput);
    this.interviewService.calculateScore(this.questionInput.length);
    this.interviewService.calculateConfidence();
    this.questionInput = '';
  }

  endInterview() {
  this.interviewService.endInterview();
  }

  onEndInterviewClick() {
    this.showConfirm = true;
  }

  confirmEndInterview() {
    this.showConfirm = false;
    this.interviewService.endInterview();

    this.router.navigate(['/']);
  }

  cancelEndInterview() {
    this.showConfirm = false;
  }


}
