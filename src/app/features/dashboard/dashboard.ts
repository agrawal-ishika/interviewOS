import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../services/dashboard.service';
import { InterviewSession } from '../../models/interview.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class DashboardComponent implements OnInit {
  latestSession: InterviewSession | null = null;
  emptyState = false;
  loading = true;

  constructor(public dashboard: DashboardService) {}

  ngOnInit() {
    this.dashboard.getLatestSession().subscribe({
      next: (session) => {
        this.latestSession = session as InterviewSession;
        this.emptyState = false;
        this.loading = false;
      },
      error: (err) => {
        if (err.status === 404) {
          this.latestSession = null;
          this.emptyState = true;
        }
        this.loading = false;
      }
    });
  }

  get trends() {
    return this.dashboard.getTrends();
  }
}
