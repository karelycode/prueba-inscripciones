import { Inscription, Sector } from '../models/inscription.model';

const ADVANCE_RANGE = { min: 0, max: 100 } as const;
const SCORE_RANGE = { min: 0, max: 10 } as const;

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
 * Regla "precio mayor a 0" del enunciado: el endpoint no tiene precios,
 * así que se aplica a la calificación del curso.
 */
const hasPositiveScore = (value: unknown): value is number =>
  isInRange(value, SCORE_RANGE) && value > 0;

/** Regla "categoría existente" del enunciado: la categoría de un curso es su sector. */
export function isValidSector(sector: unknown): sector is Sector {
  const s = sector as Partial<Sector> | null | undefined;
  return !!s && isFiniteNumber(s.id) && hasText(s.name);
}

/** Reúne todas las reglas de validación del enunciado. La imagen del curso no se exige. */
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
