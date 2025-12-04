// src/app/core/services/ui.store.ts
import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class UiStore {
  // señal de apertura del sidebar
  readonly sidebarOpen = signal(true);
  // tema (light/dark)
  readonly dark = signal(false);

  toggleSidebar(): void {
    this.sidebarOpen.update((v) => !v);
  }
  openSidebar(): void {
    this.sidebarOpen.set(true);
  }
  closeSidebar(): void {
    this.sidebarOpen.set(false);
  }

  darkMode = document.documentElement.classList.contains('my-app-dark');

  toggleDark(): void {
    document.documentElement.classList.toggle('my-app-dark', this.darkMode);
  }
}
