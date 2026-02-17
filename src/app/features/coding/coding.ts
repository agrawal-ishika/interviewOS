import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MonacoEditorComponent } from '../../shared/components/monaco-editor/monaco-editor';
import { CodeEvaluationService } from '../../services/code-evaluation.service';
import { SpeechService } from '../../services/speech.service';

@Component({
  selector: 'app-coding',
  standalone: true,
  imports: [CommonModule, MonacoEditorComponent],
  templateUrl: './coding.html',
  styleUrls: ['./coding.scss']
})
export class CodingComponent {

  code = `function twoSum(nums, target) {
  // write your solution
}`;
  result!: string;

constructor(
  private evaluator: CodeEvaluationService,
  public speech: SpeechService
) {}

submitCode() {
  this.result = JSON.stringify(this.evaluator.evaluate(this.code), null, 2);
}
}
