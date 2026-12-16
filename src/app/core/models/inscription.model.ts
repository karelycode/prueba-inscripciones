/**
 * Interfaces que describen la respuesta de
 * GET /old/api/inscriptions/TestReport
 */

/** Sector al que pertenece un curso. Se usa también como "categoría". */
export interface Sector {
  id: number;
  name: string;
  /** Color hexadecimal asociado al sector, p. ej. "#19AAA3". */
  colorTheme: string;
}

export interface Course {
  name: string;
  imageUrl?: string;
  sector: Sector;
}

export interface Inscription {
  courseId: number;
  reactionId?: number;
  /** Fecha ISO de inscripción (el nombre del campo viene así del API). */
  inscripcionDate: string;
  certificationDate: string | null;
  /** Porcentaje de avance (0-100). */
  advance: number;
  /** Calificación del curso (0-10). */
  scoreCourse: number;
  folioCertificate: string;
  anyTest: boolean;
  course: Course;
}

export interface Person {
  name: string;
  lastName: string;
}

/** Respuesta cruda del endpoint. */
export interface InscriptionsReportResponse {
  email: string;
  people: Person[];
  inscriptions: Inscription[];
}

/** Modelo ya validado que consume la UI. */
export interface InscriptionsReport {
  ownerName: string;
  email: string;
  inscriptions: Inscription[];
  /** Registros descartados por venir con datos incompletos. */
  discardedCount: number;
}
