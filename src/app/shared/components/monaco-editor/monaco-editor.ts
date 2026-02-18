import {
  Component,
  Input,
  Output,
  EventEmitter,
  AfterViewInit,
  OnChanges,
  SimpleChanges,
  ViewChild,
  ElementRef
} from '@angular/core';
import * as monaco from 'monaco-editor/esm/vs/editor/editor.api.js';

@Component({
  selector: 'app-monaco-editor',
  standalone: true,
  template: `<div #editorContainer class="editor-container"></div>`,
  styles: [`
    .editor-container {
      height: 400px;
      border: 1px solid #e5e7eb;
      border-radius: 6px;
    }
  `]
})

export class MonacoEditorComponent
  implements AfterViewInit, OnChanges {

  @ViewChild('editorContainer', { static: true })
  editorContainer!: ElementRef<HTMLDivElement>;

  /** Code coming from parent */
  @Input() code = '';

  /** Emit code changes back to parent */
  @Output() codeChange = new EventEmitter<string>();

  private editor!: monaco.editor.IStandaloneCodeEditor;
  private isUpdatingFromOutside = false;

  ngAfterViewInit() {
    this.editor = monaco.editor.create(
      this.editorContainer.nativeElement,
      {
        value: this.code,
        language: 'javascript',
        theme: 'vs-dark',
        automaticLayout: true,
        minimap: { enabled: false }
      }
    );

    this.editor.onDidChangeModelContent(() => {
      if (this.isUpdatingFromOutside) return;
      this.codeChange.emit(this.editor.getValue());
    });
  }

  ngOnChanges(changes: SimpleChanges) {
    if (!this.editor) return;

    if (changes['code']) {
      const newCode = changes['code'].currentValue ?? '';

      if (newCode !== this.editor.getValue()) {
        this.isUpdatingFromOutside = true;
        this.editor.setValue(newCode);
        this.isUpdatingFromOutside = false;
      }
    }
  }
}
