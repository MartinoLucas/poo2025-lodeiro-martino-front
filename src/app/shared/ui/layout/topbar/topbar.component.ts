// src/app/ui/layout/topbar/topbar.component.ts
import { Component, inject } from '@angular/core';
import { ToggleButtonModule } from 'primeng/togglebutton';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { UiStore } from '../../../../core/services/ui.store';
import { CommonModule } from '@angular/common';
import { ToggleSwitchModule } from 'primeng/toggleswitch';

@Component({
  selector: 'app-topbar',
  imports: [ToggleButtonModule, FormsModule, ButtonModule, CommonModule, ToggleSwitchModule],
  templateUrl: './topbar.component.html',
  styles: [':host { display:block; }'],
})
export class TopbarComponent {
  private readonly ui = inject(UiStore);
  darkMode = document.documentElement.classList.contains('my-app-dark');

  toggleSidebar() {
    this.ui.toggleSidebar();
  }
  toggleDark(): void {
    document.documentElement.classList.toggle('my-app-dark', this.darkMode);
  }
}
