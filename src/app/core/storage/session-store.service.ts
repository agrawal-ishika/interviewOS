import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { InterviewSession } from '../../models/interview.model';

@Injectable({
  providedIn: 'root'
})
export class SessionStoreService {
  private readonly API = 'http://localhost:3001/sessions';

  private _sessions = signal<InterviewSession[]>([]);

  constructor(private http: HttpClient) {}

  /** Load sessions from backend */
  load() {
    this.http.get<InterviewSession[]>(this.API).subscribe({
      next: data => this._sessions.set(data),
      error: () => this._sessions.set([])
    });
  }

  /** Add session to backend */
  add(session: InterviewSession) {
    this.http.post(this.API, session).subscribe({
      next: () => this.load()
    });
  }

  /** Read-only access */
  getAll(): InterviewSession[] {
    return this._sessions();
  }
}
