import { Injectable, signal } from '@angular/core';

declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

@Injectable({
  providedIn: 'root'
})
export class SpeechService {

  transcript = signal<string>('');
  confidence = signal<number>(0);
  isListening = signal<boolean>(false);

  private recognition: any;

  constructor() {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      console.warn('Speech Recognition API not supported in this browser');
      return;
    }

    this.recognition = new SpeechRecognition();
    this.recognition.continuous = true;
    this.recognition.interimResults = true;

    this.recognition.onresult = (event: any) => {
      const lastResult = event.results[event.results.length - 1];
      const text = lastResult[0].transcript;

      this.transcript.set(text);

      // very basic confidence heuristic (we’ll improve later)
      this.confidence.set(Math.min(text.length, 100));
    };

    this.recognition.onend = () => {
      this.isListening.set(false);
    };
  }

  start() {
    if (!this.recognition) return;
    this.isListening.set(true);
    this.recognition.start();
  }

  stop() {
    if (!this.recognition) return;
    this.recognition.stop();
    this.isListening.set(false);
  }

  reset() {
    this.transcript.set('');
    this.confidence.set(0);
  }
}
