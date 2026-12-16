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

type Tab = 'all' | 'inProgress' | 'completed';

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
  protected readonly status = signal<LoadStatus>('loading');
  protected readonly errorMessage = signal('');
  protected readonly report = signal<InscriptionsReport | null>(null);

  // Pestañas
  protected readonly tabs: { id: Tab; label: string }[] = [{ id: 'all', label: 'Tus cursos' }];
  protected readonly tab = signal<Tab>('all');

  // Filtros
  protected readonly search = signal('');

  protected readonly onlyStarted = signal(false);

  // Derivados

  protected readonly filtered = computed(() => {
    const term = this.normalize(this.search());

    const onlyStarted = this.onlyStarted();
    const tab = this.tab();
    return (this.report()?.inscriptions ?? []).filter(
      (i) =>
        (tab === 'all' || (tab === 'completed' ? i.advance >= 100 : i.advance < 100)) &&
        (!onlyStarted || i.advance > 0) &&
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

    this.onlyStarted.set(false);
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
