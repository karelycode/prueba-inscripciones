/**
 * Producción: se llama directamente al backend.
 * Nota: el endpoint no expone cabeceras CORS, por lo que en producción
 * debe servirse detrás de un proxy inverso o habilitar CORS en el backend.
 */
export const environment = {
  production: true,
  apiBaseUrl: 'https://besvc.capacitateparaelempleo.org/old/api',
};
