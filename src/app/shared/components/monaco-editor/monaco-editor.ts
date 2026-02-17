import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import loader from '@monaco-editor/loader';

@Component({
  selector: 'app-monaco-editor',
  standalone: true,
  imports: [CommonModule],
  template: `<div #editorContainer class="editor"></div>`,
  styles: [`
    .editor {
      height: 400px;
      border: 1px solid #ddd;
    }
  `]
})
export class MonacoEditorComponent implements OnInit {

  @ViewChild('editorContainer', { static: true })
  container!: ElementRef<HTMLDivElement>;

  @Input() code = '';
  @Input() language = 'javascript';

  ngOnInit() {
    loader.init().then(monaco => {
      monaco.editor.create(this.container.nativeElement, {
        value: this.code,
        language: this.language,
        theme: 'vs-dark',
        automaticLayout: true
      });
    });
  }
}
