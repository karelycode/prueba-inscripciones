import { registerLocaleData } from '@angular/common';
import { provideHttpClient, withFetch } from '@angular/common/http';
import localeEsMx from '@angular/common/locales/es-MX';
import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';

import { routes } from './app.routes';

/** Registra el formato regional de México para fechas, números y monedas. */
registerLocaleData(localeEsMx);

/**
 * Configuración global de la aplicación.
 *
 * - Router con carga diferida y paso de parámetros de ruta a los `input()`.
 * - `HttpClient` basado en `fetch`.
 * - Locale `es-MX` para los pipes de fecha, número y moneda.
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withFetch()),
    { provide: LOCALE_ID, useValue: 'es-MX' },
  ],
};
