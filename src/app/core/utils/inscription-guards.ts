import { Inscription, Sector } from '../models/inscription.model';

const hasText = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0;

const isFiniteNumber = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value);

export function isValidSector(sector: unknown): sector is Sector {
  const s = sector as Partial<Sector> | null | undefined;
  return !!s && isFiniteNumber(s.id) && hasText(s.name);
}

/**
 * Validación de "datos completos" para un registro del API:
 * nombre de curso obligatorio, sector (categoría) existente y campos numéricos válidos.
 */
export function isCompleteInscription(item: unknown): item is Inscription {
  const i = item as Partial<Inscription> | null | undefined;
  return (
    !!i &&
    isFiniteNumber(i.courseId) &&
    hasText(i.inscripcionDate) &&
    isFiniteNumber(i.advance) &&
    isFiniteNumber(i.scoreCourse) &&
    !!i.course &&
    hasText(i.course.name) &&
    isValidSector(i.course.sector)
  );
}

/** Lista de sectores únicos, ordenados alfabéticamente. */
export function uniqueSectors(inscriptions: Inscription[]): Sector[] {
  const byId = new Map<number, Sector>();
  for (const { course } of inscriptions) {
    byId.set(course.sector.id, course.sector);
  }
  return [...byId.values()].sort((a, b) => a.name.localeCompare(b.name, 'es'));
}
