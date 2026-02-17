import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/dashboard/dashboard') 
        .then(m => m.DashboardComponent)
  },
  {
    path: 'interview',
    loadComponent: () =>
      import('./features/interview/interview')
        .then(m => m.InterviewComponent)
  },
  {
    path: 'resume',
    loadComponent: () =>
      import('./features/resume/resume')
        .then(m => m.ResumeComponent)
  },
  {
    path: 'coding',
    loadComponent: () =>
      import('./features/coding/coding')
        .then(m => m.CodingComponent)
  }
];
