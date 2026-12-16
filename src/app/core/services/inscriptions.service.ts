import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, retry, shareReplay, throwError, timeout } from 'rxjs';

import { environment } from '../../../environments/environment';
import { InscriptionsReport, InscriptionsReportResponse } from '../models/inscription.model';
import { toFriendlyErrorMessage } from '../utils/http-error';
import { isCompleteInscription } from '../utils/inscription-guards';

/** Tiempo máximo de espera de la petición, en milisegundos. */
const REQUEST_TIMEOUT_MS = 15_000;

/**
 * Consume el endpoint `inscriptions/TestReport` y entrega el reporte ya validado.
 *
 * Aplica un tiempo límite, un reintento automático y mensajes de error legibles,
 * y guarda la respuesta en caché.
 */
@Injectable({ providedIn: 'root' })
export class InscriptionsService {
  private readonly http = inject(HttpClient);
  /** URL completa del endpoint, según el entorno. */
  private readonly reportUrl = `${environment.apiBaseUrl}/inscriptions/TestReport`;

  /** Caché de la petición para no repetirla al volver a la pantalla. */
  private report$?: Observable<InscriptionsReport>;

  /**
   * Obtiene el reporte de inscripciones.
   * @param forceRefresh Si es `true`, ignora la caché y vuelve a consultar el endpoint.
   * @returns Observable que emite el reporte validado. Si la petición falla, emite
   *   un `Error` con un mensaje listo para mostrar al usuario.
   */
  getReport(forceRefresh = false): Observable<InscriptionsReport> {
    if (!this.report$ || forceRefresh) {
      this.report$ = this.http.get<InscriptionsReportResponse>(this.reportUrl).pipe(
        timeout(REQUEST_TIMEOUT_MS),
        retry(1),
        map((response) => this.toReport(response)),
        catchError((error: unknown) => {
          this.report$ = undefined; // permite reintentar en la siguiente llamada
          return throwError(() => new Error(toFriendlyErrorMessage(error)));
        }),
        shareReplay({ bufferSize: 1, refCount: false }),
      );
    }
    return this.report$;
  }

  /**
   * Convierte la respuesta cruda en el modelo de la UI y descarta los registros inválidos.
   * @param response Respuesta del endpoint.
   * @returns Reporte con el nombre del usuario, sus inscripciones válidas y cuántas se descartaron.
   * @throws Error si la respuesta no incluye la lista de inscripciones.
   */
  private toReport(response: InscriptionsReportResponse): InscriptionsReport {
    if (!response || !Array.isArray(response.inscriptions)) {
      throw new Error('La respuesta del servidor no tiene el formato esperado.');
    }

    const inscriptions = response.inscriptions.filter(isCompleteInscription);
    const person = response.people?.[0];

    return {
      ownerName: person ? `${person.name} ${person.lastName}`.trim() : 'Sin nombre',
      email: response.email ?? '',
      inscriptions,
      discardedCount: response.inscriptions.length - inscriptions.length,
    };
  }
}
