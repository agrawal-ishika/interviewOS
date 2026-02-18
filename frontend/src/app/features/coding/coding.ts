import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CodeEvaluationService } from '../../services/code-evaluation.service';
import { SpeechService } from '../../services/speech.service';
import { AppConfigService } from '../../core/config/app-config.service';
import { MonacoEditorComponent } from '../../shared/components/monaco-editor/monaco-editor';
import { Router } from '@angular/router';
import { InterviewService } from '../../services/interview.service';


@Component({
  selector: 'app-coding',
  standalone: true,
  imports: [CommonModule, FormsModule, MonacoEditorComponent],
  templateUrl: './coding.html',
  styleUrls: ['./coding.scss']
})
export class CodingComponent implements OnInit {

  languages: Array<{
    id: string;
    label: string;
    versions: string[];
  }> = [];

  selectedLanguage!: {
    id: string;
    label: string;
    versions: string[];
  };

  selectedVersion = '';
  code = '';
  isRunning = false;
  runOutput = '';
  evaluationResult: string[] = [];
  private runCodeSnapshot = '';
  private runTimer: any = null;

  constructor(
    private config: AppConfigService,
    private evaluator: CodeEvaluationService,
    public speech: SpeechService,
    private interviewService: InterviewService,
    private router: Router

) {}

  ngOnInit() {
  const cfg = this.config.config();

  if (!cfg || !cfg.coding) {
    console.error('Coding config missing');
    return;
  }

  this.languages = cfg.coding.languages;
  this.selectedLanguage = this.languages[0];
  this.selectedVersion = this.selectedLanguage.versions[0];

  this.loadTemplate(); // 👈 THIS is what loads editor by default
}

  onLanguageChange(langId: string) {
    this.selectedLanguage = this.languages.find(
      (l: { id: string }) => l.id === langId
    )!;

    this.selectedVersion = this.selectedLanguage.versions[0];
    this.loadTemplate();
  }

  private loadTemplate() {
  const cfg = this.config.config();

  if (!cfg || !cfg.coding || !cfg.coding.templates) {
    console.error('Coding templates missing in config');
    this.code = '';
    return;
  }

  const templates = cfg.coding.templates;
  const langId = this.selectedLanguage?.id;

  if (!langId || !templates[langId]) {
    console.warn(`No template found for language: ${langId}`);
    this.code = '';
    return;
  }

  this.code = templates[langId].default ?? '';
  }

  runCode() {
  const cfg = this.config.config().coding;

  if (!this.code || this.code.trim().length === 0) {
    this.runOutput = cfg.run.emptyCodeOutput;
    this.evaluationResult = [];
    return;
  }
  this.runCodeSnapshot = this.code;
  if (this.runTimer) {
    clearTimeout(this.runTimer);
  }
  this.isRunning = true;
  this.runOutput = '';
  this.evaluationResult = [];

  this.runTimer = setTimeout(() => {
      const isSuccess = this.code.length > 50;

      this.runOutput = isSuccess
        ? cfg.run.successOutput
        : cfg.run.errorOutput;

      // 🔥 IMPORTANT: stop running FIRST
      this.isRunning = false;
      this.runTimer = null;

      // 🔥 THEN evaluate
      this.evaluateCode();
    }, cfg.run.delayMs);
  }

  evaluateCode() {
  const cfg = this.config.config().coding.evaluation;
  const code = this.code ?? '';

  const feedback: string[] = [];

  if (code.length < cfg.minLength) {
    feedback.push(...cfg.feedback.weak);
  } else {
    feedback.push(...cfg.feedback.average);
  }

  if (code.includes('function')) {
    feedback.push(cfg.signals.functions);
  }
  if (code.includes('for') || code.includes('while')) {
    feedback.push(cfg.signals.loops);
  }
  if (code.includes('if')) {
    feedback.push(cfg.signals.conditions);
  }
  if (code.includes('//')) {
    feedback.push(cfg.signals.comments);
  }

  this.evaluationResult = [...new Set(feedback)];
}

calculateCodingScore(): number {
  const cfg = this.config.config().coding.evaluation;
  const codeLength = this.runCodeSnapshot.length;

  if (codeLength < cfg.minLength) return 40;
  if (codeLength < cfg.minLength * 2) return 65;
  return 85;
}

endInterview() {
  const codingScore = this.calculateCodingScore();

  // const session = this.interviewService.endInterview();

  this.router.navigate(['/dashboard']);
}


}
