import { Inscription } from '../models/inscription.model';
import { isCompleteInscription } from './inscription-guards';

const base: Inscription = {
  courseId: 1,
  inscripcionDate: '2022-01-01T00:00:00',
  certificationDate: null,
  advance: 50,
  scoreCourse: 8,
  folioCertificate: 'abc',
  anyTest: true,
  course: {
    name: 'Panadero',
    imageUrl: 'https://img/1.png',
    sector: { id: 10, name: 'Alimentos', colorTheme: '#99CC33' },
  },
};

const withCourse = (course: Partial<Inscription['course']>) => ({
  ...base,
  course: { ...base.course, ...course },
});

const withSector = (sector: Partial<Inscription['course']['sector']>) =>
  withCourse({ sector: { ...base.course.sector, ...sector } });

describe('isCompleteInscription', () => {
  it('acepta un registro con datos completos', () => {
    expect(isCompleteInscription(base)).toBe(true);
  });

  describe('nombre obligatorio', () => {
    it('rechaza un curso sin nombre o con nombre en blanco', () => {
      expect(isCompleteInscription(withCourse({ name: '' }))).toBe(false);
      expect(isCompleteInscription(withCourse({ name: '   ' }))).toBe(false);
    });

    it('acepta un nombre con espacios al final (vienen así del API)', () => {
      expect(isCompleteInscription(withCourse({ name: 'Instalador de Home Networking ' }))).toBe(
        true,
      );
    });
  });

  describe('categoría existente', () => {
    it('rechaza un curso sin sector', () => {
      expect(isCompleteInscription(withCourse({ sector: undefined as never }))).toBe(false);
    });

    it('rechaza un sector sin nombre o sin id numérico', () => {
      expect(isCompleteInscription(withSector({ name: '' }))).toBe(false);
      expect(isCompleteInscription(withSector({ id: '7' as never }))).toBe(false);
    });
  });

  describe('mayor a 0 (calificación)', () => {
    it('rechaza un curso con calificación 0 o negativa', () => {
      expect(isCompleteInscription({ ...base, scoreCourse: 0 })).toBe(false);
      expect(isCompleteInscription({ ...base, scoreCourse: -3 })).toBe(false);
    });

    it('acepta cualquier calificación mayor a 0, hasta 10', () => {
      expect(isCompleteInscription({ ...base, scoreCourse: 0.5 })).toBe(true);
      expect(isCompleteInscription({ ...base, scoreCourse: 1 })).toBe(true);
      expect(isCompleteInscription({ ...base, scoreCourse: 10 })).toBe(true);
    });

    it('rechaza una calificación mayor a 10', () => {
      expect(isCompleteInscription({ ...base, scoreCourse: 10.5 })).toBe(false);
    });
  });

  describe('datos completos', () => {
    it('rechaza registros nulos o sin curso', () => {
      expect(isCompleteInscription(null)).toBe(false);
      expect(isCompleteInscription({ ...base, course: undefined })).toBe(false);
    });

    it('acepta el avance en los límites 0 y 100', () => {
      expect(isCompleteInscription({ ...base, advance: 0 })).toBe(true);
      expect(isCompleteInscription({ ...base, advance: 100 })).toBe(true);
    });

    it('rechaza un avance fuera de 0 a 100 o que no sea número', () => {
      expect(isCompleteInscription({ ...base, advance: -1 })).toBe(false);
      expect(isCompleteInscription({ ...base, advance: 101 })).toBe(false);
      expect(isCompleteInscription({ ...base, advance: Number.NaN })).toBe(false);
    });


    it('rechaza una fecha de inscripción vacía o inválida', () => {
      expect(isCompleteInscription({ ...base, inscripcionDate: '' })).toBe(false);
      expect(isCompleteInscription({ ...base, inscripcionDate: 'no-es-fecha' })).toBe(false);
    });

    it('acepta colores hex de 3 o 6 dígitos, en mayúsculas o minúsculas', () => {
      expect(isCompleteInscription(withSector({ colorTheme: '#ff5c04' }))).toBe(true);
      expect(isCompleteInscription(withSector({ colorTheme: '#000' }))).toBe(true);
    });

    it('rechaza un color del sector vacío o inválido', () => {
      expect(isCompleteInscription(withSector({ colorTheme: '' }))).toBe(false);
      expect(isCompleteInscription(withSector({ colorTheme: 'verde' }))).toBe(false);
    });

    it('no exige imagen: el curso sin imageUrl es válido', () => {
      expect(isCompleteInscription(withCourse({ imageUrl: undefined }))).toBe(true);
    });
  });
});
