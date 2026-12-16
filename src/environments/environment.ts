/**
 * Configuración de producción (`ng build`).
 * El endpoint no envía cabeceras CORS, así que la app llama a una ruta relativa
 * y el proxy de Vercel (vercel.json) la reenvía al backend real.
 */
export const environment = {
  /** Indica si es el build de producción. */
  production: true,
  /** URL base del API. */
  apiBaseUrl: '/old/api',
};
