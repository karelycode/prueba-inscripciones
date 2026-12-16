/**
 * Estados posibles de una carga asíncrona en la UI.
 * - `loading`: la petición está en curso.
 * - `success`: los datos llegaron y se pueden mostrar.
 * - `error`: la petición falló; se muestra el mensaje y la opción de reintentar.
 */
export type LoadStatus = 'loading' | 'success' | 'error';
