import { Injectable, signal } from '@angular/core';
import { InterviewSession } from '../../models/interview.model';

@Injectable({
  providedIn: 'root'
})
export class SessionStoreService {
  private sessions = signal<InterviewSession[]>([]);

  load(sessions: InterviewSession[] = []) {
    this.sessions.set(sessions);
  }

  add(session: InterviewSession) {
    this.sessions.update(list => [session, ...list]);
  }

  getAll(): InterviewSession[] {
    return this.sessions();
  }
}
