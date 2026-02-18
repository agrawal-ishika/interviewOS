import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-resume',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: './resume.html',
  styleUrls: ['./resume.scss']
})
export class ResumeComponent {

  resumeText = '';

  generateQuestions() {
    console.log(this.resumeText);
  }
}
