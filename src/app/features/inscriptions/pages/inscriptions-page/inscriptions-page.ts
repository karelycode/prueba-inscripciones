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
import { uniqueSectors } from '../../../../core/utils/inscription-guards';
import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { ErrorState } from '../../../../shared/components/error-state/error-state';
import { LoadingState } from '../../../../shared/components/loading-state/loading-state';
import { InscriptionCard } from '../../components/inscription-card/inscription-card';
import { InscriptionsFilters } from '../../components/inscriptions-filters/inscriptions-filters';
import { InscriptionsSummary } from '../../components/inscriptions-summary/inscriptions-summary';

@Component({
  selector: 'app-inscriptions-page',
  imports: [
    EmptyState,
    ErrorState,
    LoadingState,
    InscriptionCard,
    InscriptionsFilters,
    InscriptionsSummary,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './inscriptions-page.html',
})
export class InscriptionsPage implements OnInit {
  private readonly inscriptionsService = inject(InscriptionsService);
  private readonly destroyRef = inject(DestroyRef);

  // Estado de la carga
  protected readonly status = signal<LoadStatus>('loading');
  protected readonly errorMessage = signal('');
  protected readonly report = signal<InscriptionsReport | null>(null);

  // Filtros
  protected readonly search = signal('');
  protected readonly sectorId = signal<number | null>(null);

  // Derivados
  protected readonly sectors = computed(() => uniqueSectors(this.report()?.inscriptions ?? []));

  protected readonly filtered = computed(() => {
    const term = this.normalize(this.search());
    const sectorId = this.sectorId();
    return (this.report()?.inscriptions ?? []).filter(
      (i) =>
        (sectorId === null || i.course.sector.id === sectorId) &&
        (!term || this.normalize(i.course.name).includes(term)),
    );
  });

  ngOnInit(): void {
    this.load();
  }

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

  protected clearFilters(): void {
    this.search.set('');
    this.sectorId.set(null);
  }

  /** Minúsculas y sin acentos, para que "tecnico" encuentre "Técnico". */
  private normalize(text: string): string {
    return text
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '')
      .toLowerCase()
      .trim();
  }
}
