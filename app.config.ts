import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { providePrimeNG } from 'primeng/config';
import {
  provideHttpClient,
  withInterceptors,
  withFetch,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { importProvidersFrom } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { routes } from './app.routes';
import Aura from '@primeng/themes/aura';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { CredentialsInterceptor } from './auth/credentials-interceptor.interceptor';
import { authErrorInterceptor } from './auth/authError.interceptor';
import { APP_CONFIG, createAppConfig } from './config/app.config.token';
import { esPrimeng } from './i18n/primeng.es';

export const appConfig: ApplicationConfig = {
  providers: [
    // Router
    provideRouter(routes),
    // HTTP Client with both configurations
    provideHttpClient(
      withFetch(),
      withInterceptors([CredentialsInterceptor, authErrorInterceptor])
    ),
    // Animations
    provideAnimationsAsync(),
    // PrimeNG configuration
    providePrimeNG({
      theme: {
        preset: Aura,
        options: {
          cssLayer: {
            name: 'primeng',
            order: 'theme, base, primeng',
          },
          darkModeSelector: '.my-app-dark',
        },
      },
      ripple: true,
      translation: esPrimeng,
    }),
    // Forms module for QR implementation
    importProvidersFrom(FormsModule),
    // Configuración dinámica de variables de entorno
    {
      provide: APP_CONFIG,
      useFactory: createAppConfig,
    },
  ],
};
