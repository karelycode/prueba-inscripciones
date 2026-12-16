/**
 * Configuración de producción (`ng build`).
 * El endpoint no envía cabeceras CORS: en producción hay que servir la app detrás
 * de un proxy inverso o habilitar CORS en el backend.
 */
export const environment = {
  /** Indica si es el build de producción. */
  production: true,
  /** URL base del API. */
  apiBaseUrl: 'https://besvc.capacitateparaelempleo.org/old/api',
};
