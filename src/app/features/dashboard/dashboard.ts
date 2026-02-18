import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../services/dashboard.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class DashboardComponent {

  constructor(public dashboard: DashboardService) {}

  /** Expose trends safely */
  get trends() {
    return this.dashboard.getTrends();
  }
  get latestSession() {
  return this.dashboard.sessions[0] ?? null;
}

}
