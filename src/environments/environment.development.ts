/**
 * Configuración de desarrollo (`ng serve`).
 * La URL es relativa: la resuelve el proxy (proxy.conf.json) para evitar el bloqueo de CORS.
 */
export const environment = {
  /** Indica si es el build de producción. */
  production: false,
  /** URL base del API, relativa al servidor de desarrollo. */
  apiBaseUrl: '/old/api',
};
