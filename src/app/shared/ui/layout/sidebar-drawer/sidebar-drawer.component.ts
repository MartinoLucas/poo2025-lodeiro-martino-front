// src/app/ui/layout/sidebar-drawer/sidebar-drawer.component.ts
import { Component, ViewChild, computed, inject, signal, DestroyRef } from '@angular/core';
import { DrawerModule, Drawer } from 'primeng/drawer';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';
import { AvatarModule } from 'primeng/avatar';
import { StyleClassModule } from 'primeng/styleclass';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { UiStore } from '../../../../core/services/ui.store';

@Component({
  selector: 'app-sidebar-drawer',
  standalone: true,
  imports: [
    DrawerModule,
    ButtonModule,
    RippleModule,
    AvatarModule,
    StyleClassModule,
    NgTemplateOutlet,
    RouterLink,
  ],
  templateUrl: './sidebar-drawer.component.html',
  styles: [':host { display: contents; }'],
})
export class SidebarDrawerComponent {
  @ViewChild('drawerRef') drawerRef!: Drawer;

  private readonly ui = inject(UiStore);
  private readonly destroyRef = inject(DestroyRef);

  // estado del sidebar desde el store
  visible = computed(() => this.ui.sidebarOpen());

  // detecta viewport: mobile <= 767px
  readonly isMobile = signal<boolean>(true);
  private mql: MediaQueryList | null = null;

  constructor() {
    if (typeof window !== 'undefined' && 'matchMedia' in window) {
      this.mql = window.matchMedia('(max-width: 767px)');
      this.isMobile.set(this.mql.matches);

      const handler = (e: MediaQueryListEvent) => this.isMobile.set(e.matches);
      this.mql.addEventListener('change', handler);
      this.destroyRef.onDestroy(() => this.mql?.removeEventListener('change', handler));
    }
  }

  // cierra imperativamente el Drawer (mobile) y sincroniza el store
  closeCallback(e: Event): void {
    this.drawerRef?.close?.(e);
    this.ui.closeSidebar();
  }

  // sincroniza cuando cierra por overlay/ESC
  onVisibleChange(v: boolean) {
    v ? this.ui.openSidebar() : this.ui.closeSidebar();
  }
}
