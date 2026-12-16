import { Inscription } from '../models/inscription.model';
import { isCompleteInscription, uniqueSectors } from './inscription-guards';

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

describe('isCompleteInscription', () => {
  it('acepta un registro con datos completos', () => {
    expect(isCompleteInscription(base)).toBe(true);
  });

  it('rechaza un curso sin nombre o con nombre en blanco', () => {
    expect(isCompleteInscription(withCourse({ name: '' }))).toBe(false);
    expect(isCompleteInscription(withCourse({ name: '   ' }))).toBe(false);
  });

  it('rechaza un curso sin sector (categoría) válido', () => {
    expect(isCompleteInscription(withCourse({ sector: undefined as never }))).toBe(false);
    expect(
      isCompleteInscription(withCourse({ sector: { id: 3, name: '', colorTheme: '#000' } })),
    ).toBe(false);
  });

  it('rechaza registros sin curso o con campos numéricos inválidos', () => {
    expect(isCompleteInscription({ ...base, course: undefined })).toBe(false);
    expect(isCompleteInscription({ ...base, advance: Number.NaN })).toBe(false);
    expect(isCompleteInscription(null)).toBe(false);
  });
});

describe('uniqueSectors', () => {
  it('devuelve los sectores sin repetir y ordenados por nombre', () => {
    const tech = { id: 7, name: 'Tecnología', colorTheme: '#19AAA3' };
    const list = [base, withCourse({ sector: tech }), withCourse({ sector: tech })];

    expect(uniqueSectors(list).map((s) => s.name)).toEqual(['Alimentos', 'Tecnología']);
  });
});
