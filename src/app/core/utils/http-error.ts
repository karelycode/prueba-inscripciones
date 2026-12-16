import { HttpErrorResponse } from '@angular/common/http';
import { TimeoutError } from 'rxjs';

/**
 * Convierte cualquier error de la petición en un mensaje legible para el usuario.
 * @param error Error recibido: `TimeoutError`, `HttpErrorResponse`, `Error` u otro valor.
 * @returns Mensaje en español que se puede mostrar en pantalla.
 */
export function toFriendlyErrorMessage(error: unknown): string {
  if (error instanceof TimeoutError) {
    return 'El servidor tardó demasiado en responder. Intenta de nuevo.';
  }

  if (error instanceof HttpErrorResponse) {
    if (error.status === 0) {
      return 'No fue posible conectar con el servidor. Revisa tu conexión a internet.';
    }
    if (error.status === 404) {
      return 'No se encontró la información solicitada (404).';
    }
    if (error.status >= 500) {
      return `El servidor presentó un error (${error.status}). Intenta más tarde.`;
    }
    return `La solicitud no pudo completarse (${error.status}).`;
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return 'Ocurrió un error inesperado.';
}
