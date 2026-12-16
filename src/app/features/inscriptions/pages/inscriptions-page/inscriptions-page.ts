import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { InscriptionsReport } from '../../../../core/models/inscription.model';
import { LoadStatus } from '../../../../core/models/load-state.model';
import { InscriptionsService } from '../../../../core/services/inscriptions.service';

import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { ErrorState } from '../../../../shared/components/error-state/error-state';
import { LoadingState } from '../../../../shared/components/loading-state/loading-state';
import { InscriptionCard } from '../../components/inscription-card/inscription-card';
import { InscriptionsFilters } from '../../components/inscriptions-filters/inscriptions-filters';
import { ProfileHeader } from '../../components/profile-header/profile-header';

/**
 * Página "Mis cursos": carga el reporte del usuario y muestra su perfil y sus cursos.
 *
 * Maneja los estados de carga, error y lista vacía, y filtra los cursos por nombre.
 */
@Component({
  selector: 'app-inscriptions-page',
  imports: [
    EmptyState,
    ErrorState,
    LoadingState,
    InscriptionCard,
    InscriptionsFilters,
    ProfileHeader,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './inscriptions-page.html',
})
export class InscriptionsPage implements OnInit {
  private readonly inscriptionsService = inject(InscriptionsService);
  private readonly destroyRef = inject(DestroyRef);

  // Estado de la carga
  /** Estado actual de la carga. */
  protected readonly status = signal<LoadStatus>('loading');
  /** Mensaje que se muestra cuando la carga falla. */
  protected readonly errorMessage = signal('');
  /** Reporte recibido, o `null` mientras no hay datos. */
  protected readonly report = signal<InscriptionsReport | null>(null);

  // Filtros
  /** Texto de búsqueda que escribe el usuario. */
  protected readonly search = signal('');

  // Derivados
  /** Cursos cuyo nombre coincide con la búsqueda (sin distinguir acentos ni mayúsculas). */
  protected readonly filtered = computed(() => {
    const term = this.normalize(this.search());
    return (this.report()?.inscriptions ?? []).filter(
      (i) => !term || this.normalize(i.course.name).includes(term),
    );
  });

  /** Carga el reporte al abrir la página. */
  ngOnInit(): void {
    this.load();
  }

  /**
   * Solicita el reporte y actualiza el estado de la página.
   * @param forceRefresh Si es `true`, vuelve a consultar el endpoint sin usar la caché.
   */
  protected load(forceRefresh = false): void {
    this.status.set('loading');
    this.errorMessage.set('');

    this.inscriptionsService
      .getReport(forceRefresh)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (report) => {
          this.report.set(report);
          this.status.set('success');
        },
        error: (error: Error) => {
          this.errorMessage.set(error.message);
          this.status.set('error');
        },
      });
  }

  /** Borra la búsqueda para volver a mostrar todos los cursos. */
  protected clearFilters(): void {
    this.search.set('');
  }

  /**
   * Pasa el texto a minúsculas y le quita los acentos, para que "tecnico" encuentre "Técnico".
   * @param text Texto original.
   * @returns Texto normalizado para comparar.
   */
  private normalize(text: string): string {
    return text
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '')
      .toLowerCase()
      .trim();
  }
}
