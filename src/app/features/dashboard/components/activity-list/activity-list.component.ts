// src/app/features/dashboard/components/activity-list/activity-list.component.ts
import { Component, input } from '@angular/core';

type Activity = { title: string; when: string };

@Component({
  selector: 'app-activity-list',
  standalone: true,
  templateUrl: './activity-list.component.html',
  styles: [':host { display:block; }'],
})
export class ActivityListComponent {
  items = input<Activity[]>([]);
}
