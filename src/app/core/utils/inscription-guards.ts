import { Inscription, Sector } from '../models/inscription.model';

/** Límites de los campos numéricos que devuelve el API. */
const ADVANCE_RANGE = { min: 0, max: 100 } as const; // porcentaje de avance
const SCORE_RANGE = { min: 0, max: 10 } as const; // calificación del curso

const HEX_COLOR = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;

const hasText = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0;

const isFiniteNumber = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value);

const isInRange = (value: unknown, range: { min: number; max: number }): value is number =>
  isFiniteNumber(value) && value >= range.min && value <= range.max;

const isValidDate = (value: unknown): value is string =>
  hasText(value) && !Number.isNaN(Date.parse(value));

const isHexColor = (value: unknown): value is string =>
  typeof value === 'string' && HEX_COLOR.test(value.trim());

/**
 * Regla "mayor a 0": el endpoint no tiene precios, así que se aplica a la
 * calificación del curso (scoreCourse), que debe ser mayor a 0 y como máximo 10.
 */
const hasPositiveScore = (value: unknown): value is number =>
  isInRange(value, SCORE_RANGE) && value > 0;

/** Regla "categoría existente": el sector debe venir con id numérico y nombre. */
export function isValidSector(sector: unknown): sector is Sector {
  const s = sector as Partial<Sector> | null | undefined;
  return !!s && isFiniteNumber(s.id) && hasText(s.name);
}

/**
 * Reglas de validación para cada registro del API:
 * - Nombre obligatorio: el curso tiene nombre y no está en blanco.
 * - Categoría existente: el curso tiene un sector válido.
 * - Mayor a 0: la calificación es mayor a 0 (y como máximo 10).
 * - Datos completos: id del curso, fecha de inscripción válida, avance entre 0 y 100,
 *   calificación entre 0 y 10 y color del sector en formato hexadecimal.
 *
 * La imagen no se exige: si falta, la tarjeta muestra la inicial del curso.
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
