/** Sector al que pertenece un curso. Se usa también como "categoría". */
export interface Sector {
  /** Identificador del sector. */
  id: number;
  /** Nombre del sector, p. ej. "Tecnología". */
  name: string;
  /** Color hexadecimal asociado al sector, p. ej. "#19AAA3". */
  colorTheme: string;
}

/** Curso al que está inscrito el usuario. */
export interface Course {
  /** Nombre del curso. */
  name: string;
  /** URL de la imagen del curso. Si no viene, la tarjeta muestra la inicial. */
  imageUrl?: string;
  /** Sector (categoría) del curso. */
  sector: Sector;
}

/** Inscripción del usuario a un curso, tal como la devuelve el API. */
export interface Inscription {
  /** Identificador del curso. */
  courseId: number;
  /** Identificador de reacción. Solo viene en algunos registros. */
  reactionId?: number;
  /** Fecha ISO de inscripción (el nombre del campo viene así del API). */
  inscripcionDate: string;
  /** Fecha ISO de certificación, o `null` si no hay. */
  certificationDate: string | null;
  /** Porcentaje de avance (0-100). */
  advance: number;
  /** Calificación del curso (0-10). */
  scoreCourse: number;
  /** Folio (UUID) del certificado. */
  folioCertificate: string;
  /** Indica si hay alguna evaluación registrada (campo `anyTest` del API). */
  anyTest: boolean;
  /** Datos del curso. */
  course: Course;
}

/** Persona dueña del reporte. */
export interface Person {
  /** Nombre(s). */
  name: string;
  /** Apellido(s). */
  lastName: string;
}

/** Respuesta cruda del endpoint. */
export interface InscriptionsReportResponse {
  /** Correo del usuario. */
  email: string;
  /** Personas asociadas al correo. La UI usa la primera. */
  people: Person[];
  /** Inscripciones sin validar. */
  inscriptions: Inscription[];
}

/** Modelo ya validado que consume la UI. */
export interface InscriptionsReport {
  /** Nombre completo del usuario. */
  ownerName: string;
  /** Correo del usuario. */
  email: string;
  /** Inscripciones que cumplen las reglas de validación. */
  inscriptions: Inscription[];
  /** Cantidad de registros descartados por no cumplir las reglas de validación. */
  discardedCount: number;
}
