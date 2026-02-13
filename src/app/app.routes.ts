import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'tasks'
  },
  {
    path: 'tasks',
    loadComponent: () =>
      import('./presentation/features/tasks/pages/tasks-page.component').then(
        (m) => m.TasksPageComponent
      )
  },
  {
    path: '**',
    redirectTo: 'tasks'
  }
];
