import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InterviewSession } from '../models/interview.model';

@Injectable({
  providedIn: 'root'
})
export class SessionApiService {
  private readonly API = 'http://localhost:3001/api/sessions';

  constructor(private http: HttpClient) {}

  createSession(session: InterviewSession): Observable<InterviewSession> {
    console.log('API CALLED → createSession', session); // ✅ MUST LOG

    return this.http.post<InterviewSession>(this.API, session);
  }

  getLatest(): Observable<InterviewSession> {
    return this.http.get<InterviewSession>(`${this.API}/latest`);
  }
}
