import { Routes } from '@angular/router';
import { LoginComponent } from './features/login/login.component';
import { AuthLayoutComponent } from './shared/ui/layout/auth-layout/auth-layout.component';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./shared/ui/layout/main-layout/main-layout.component').then(
        (m) => m.MainLayoutComponent
      ),
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'dashboard',
      },
      {
        path: 'dashboard',
        // container feature lazy
        loadComponent: () =>
          import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent),
      },
    ],
  },
  {
    path: 'login',
    component: AuthLayoutComponent,
    children: [
      {
        path: '',
        component: LoginComponent,
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
