/**
 * Configuración de desarrollo (`ng serve`).
 * La URL es relativa: la resuelve el proxy (proxy.conf.json) para evitar el bloqueo de CORS.
 */
export const environment = {
  production: false,
  apiBaseUrl: '/old/api',
};
