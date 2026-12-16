import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { InscriptionsReportResponse } from '../models/inscription.model';
import { InscriptionsService } from './inscriptions.service';

const URL_SUFFIX = '/inscriptions/TestReport';

const mockResponse: InscriptionsReportResponse = {
  email: 'persona@ejemplo.org',
  people: [{ name: 'Ana', lastName: 'López' }],
  inscriptions: [
    {
      courseId: 1,
      inscripcionDate: '2022-01-01T00:00:00',
      certificationDate: null,
      advance: 100,
      scoreCourse: 9,
      folioCertificate: 'abc',
      anyTest: true,
      course: {
        name: 'Panadero',
        imageUrl: 'https://img/1.png',
        sector: { id: 10, name: 'Alimentos', colorTheme: '#99CC33' },
      },
    },
    {
      courseId: 2,
      inscripcionDate: '2022-01-02T00:00:00',
      certificationDate: null,
      advance: 10,
      scoreCourse: 0,
      folioCertificate: 'def',
      anyTest: false,
      // Registro incompleto: sin nombre de curso
      course: { name: '', imageUrl: '', sector: { id: 7, name: 'Tecnología', colorTheme: '#000' } },
    },
  ],
};

describe('InscriptionsService', () => {
  let service: InscriptionsService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(InscriptionsService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('mapea la respuesta y descarta registros incompletos', () => {
    let result: unknown;
    service.getReport().subscribe((r) => (result = r));

    http.expectOne((req) => req.url.endsWith(URL_SUFFIX)).flush(mockResponse);

    expect(result).toEqual({
      ownerName: 'Ana López',
      email: 'persona@ejemplo.org',
      inscriptions: [mockResponse.inscriptions[0]],
      discardedCount: 1,
    });
  });

  it('reutiliza la respuesta en caché y solo vuelve a consultar si se fuerza', () => {
    service.getReport().subscribe();
    http.expectOne((req) => req.url.endsWith(URL_SUFFIX)).flush(mockResponse);

    service.getReport().subscribe();
    http.expectNone((req) => req.url.endsWith(URL_SUFFIX));

    service.getReport(true).subscribe();
    http.expectOne((req) => req.url.endsWith(URL_SUFFIX)).flush(mockResponse);
  });

  it('reintenta una vez y devuelve un mensaje amigable si falla', () => {
    let message = '';
    service.getReport().subscribe({ error: (e: Error) => (message = e.message) });

    const fail = () =>
      http
        .expectOne((req) => req.url.endsWith(URL_SUFFIX))
        .flush('error', { status: 500, statusText: 'Server Error' });
    fail(); // intento original
    fail(); // reintento

    expect(message).toContain('500');
  });
});
