/** Sector al que pertenece un curso. Se usa también como "categoría". */
export interface Sector {
  id: number;
  name: string;
  colorTheme: string;
}

export interface Course {
  name: string;
  imageUrl?: string;
  sector: Sector;
}

/** Registro tal como lo devuelve el API, incluido el nombre `inscripcionDate`. */
export interface Inscription {
  courseId: number;
  reactionId?: number;
  inscripcionDate: string;
  certificationDate: string | null;
  advance: number;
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
  discardedCount: number;
}
