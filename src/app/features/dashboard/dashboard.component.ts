// src/app/features/dashboard/dashboard.component.ts
import { Component, signal } from '@angular/core';

import { ActivityListComponent } from './components/activity-list/activity-list.component';
import { StatsCardComponent } from './components/stats-card/stats-card.component';

import { TableComponent } from '../../shared/ui/table/table.component';

type Stat = { label: string; value: string; hint?: string };
type Activity = { title: string; when: string };

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [StatsCardComponent, ActivityListComponent, TableComponent],
  templateUrl: './dashboard.component.html',
  styles: [':host { display:block; }'],
})
export class DashboardComponent {
  // señales UI/data
  stats = signal<Stat[]>([
    { label: 'Revenue', value: '$24.8k', hint: '+12%' },
    { label: 'Users', value: '1,284', hint: '+4%' },
    { label: 'Errors', value: '7', hint: '-2%' },
  ]);

  activities = signal<Activity[]>([
    { title: 'New signup', when: '3m ago' },
    { title: 'Invoice paid', when: '25m ago' },
    { title: 'Server deployed', when: '1h ago' },
  ]);
}
