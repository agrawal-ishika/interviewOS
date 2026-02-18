import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private baseUrl = 'http://localhost:5000';

  constructor(private http: HttpClient) {}

  generateQuestions(resumeText: string) {
    return this.http.post(`${this.baseUrl}/generate-questions`, { resumeText });
  }

  evaluateAnswer(data: any) {
    return this.http.post(`${this.baseUrl}/evaluate-answer`, data);
  }
}
