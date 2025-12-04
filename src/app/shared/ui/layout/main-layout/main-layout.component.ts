// src/app/ui/layout/main-layout/main-layout.component.ts
import { Component, computed, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TopbarComponent } from '../topbar/topbar.component';
import { SidebarDrawerComponent } from '../sidebar-drawer/sidebar-drawer.component';

import { CommonModule } from '@angular/common';
import { UiStore } from '../../../../core/services/ui.store';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, TopbarComponent, SidebarDrawerComponent, CommonModule],
  templateUrl: './main-layout.component.html',
  styles: [
    `
      :host {
        display: block;
        min-height: 100dvh;
        background: var(--surface-card);
      }
    `,
  ],
})
export class MainLayoutComponent {
  private readonly ui = inject(UiStore); // DI moderna :contentReference[oaicite:0]{index=0}
  // En desktop, si el sidebar está abierto => padding-left de 18rem (w-72)
  desktopPad = computed(() => (this.ui.sidebarOpen() ? 'md:pl-72' : 'md:pl-0'));
}
