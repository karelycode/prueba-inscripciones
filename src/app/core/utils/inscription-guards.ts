import { Inscription, Sector } from '../models/inscription.model';

/** Rango válido del porcentaje de avance. */
const ADVANCE_RANGE = { min: 0, max: 100 } as const;
/** Rango válido de la calificación del curso. */
const SCORE_RANGE = { min: 0, max: 10 } as const;

/** Color hexadecimal de 3 o 6 dígitos, p. ej. "#000" o "#19AAA3". */
const HEX_COLOR = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;

/** Es un texto con al menos un carácter que no sea espacio. */
const hasText = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0;

/** Es un número finito (descarta `NaN` e `Infinity`). */
const isFiniteNumber = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value);

/** Es un número finito dentro del rango, incluyendo los límites. */
const isInRange = (value: unknown, range: { min: number; max: number }): value is number =>
  isFiniteNumber(value) && value >= range.min && value <= range.max;

/** Es un texto que se puede interpretar como fecha. */
const isValidDate = (value: unknown): value is string =>
  hasText(value) && !Number.isNaN(Date.parse(value));

/** Es un color hexadecimal válido. */
const isHexColor = (value: unknown): value is string =>
  typeof value === 'string' && HEX_COLOR.test(value.trim());

/**
 * Regla "mayor a 0": el endpoint no tiene precios, así que se aplica a la
 * calificación del curso (scoreCourse), que debe ser mayor a 0 y como máximo 10.
 */
const hasPositiveScore = (value: unknown): value is number =>
  isInRange(value, SCORE_RANGE) && value > 0;

/**
 * Regla "categoría existente": el sector debe venir con id numérico y nombre.
 * @param sector Sector tal como llega del API.
 * @returns `true` si el sector es válido; además lo tipa como `Sector`.
 */
export function isValidSector(sector: unknown): sector is Sector {
  const s = sector as Partial<Sector> | null | undefined;
  return !!s && isFiniteNumber(s.id) && hasText(s.name);
}

/**
 * Validación para cada registro del API:
 * - Nombre obligatorio: el curso tiene nombre y no está en blanco.
 * - Categoría existente: el sector tiene id numérico, nombre y color hexadecimal.
 * - Mayor a 0: la calificación es mayor a 0 y como máximo 10.
 * - Datos completos: id del curso, fecha de inscripción válida y avance entre 0 y 100.
 * @param item Registro tal como llega del API.
 * @returns `true` si cumple todas las reglas; además lo tipa como `Inscription`.
 */
export function isCompleteInscription(item: unknown): item is Inscription {
  const i = item as Partial<Inscription> | null | undefined;
  return (
    !!i &&
    isFiniteNumber(i.courseId) &&
    isValidDate(i.inscripcionDate) &&
    isInRange(i.advance, ADVANCE_RANGE) &&
    hasPositiveScore(i.scoreCourse) &&
    !!i.course &&
    hasText(i.course.name) &&
    isValidSector(i.course.sector) &&
    isHexColor(i.course.sector.colorTheme)
  );
}
