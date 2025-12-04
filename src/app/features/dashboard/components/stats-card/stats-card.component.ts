// src/app/features/dashboard/components/stats-card/stats-card.component.ts
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-stats-card',
  standalone: true,
  templateUrl: './stats-card.component.html',
  styles: [':host { display:block; }'],
})
export class StatsCardComponent {
  label = input.required<string>();
  value = input.required<string>();
  hint = input<string>();
}
