import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { Inscription } from '../../../../core/models/inscription.model';

@Component({
  selector: 'app-inscriptions-summary',
  imports: [DecimalPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="grid grid-cols-2 gap-3 md:grid-cols-4">
      @for (stat of stats(); track stat.label) {
        <div class="rounded-xl border border-slate-200 bg-white p-4">
          <p class="text-xs uppercase tracking-wide text-slate-500">{{ stat.label }}</p>
          <p class="mt-1 text-2xl font-semibold text-slate-800">
            {{ stat.value | number: stat.format }}
          </p>
        </div>
      }
    </div>
  `,
})
export class InscriptionsSummary {
  readonly inscriptions = input.required<Inscription[]>();

  protected readonly stats = computed(() => {
    const list = this.inscriptions();
    const total = list.length;
    const completed = list.filter((i) => i.advance >= 100).length;
    const avgAdvance = total ? list.reduce((sum, i) => sum + i.advance, 0) / total : 0;
    const scored = list.filter((i) => i.scoreCourse > 0);
    const avgScore = scored.length
      ? scored.reduce((sum, i) => sum + i.scoreCourse, 0) / scored.length
      : 0;

    return [
      { label: 'Inscripciones', value: total, format: '1.0-0' },
      { label: 'Completados', value: completed, format: '1.0-0' },
      { label: 'Avance promedio %', value: avgAdvance, format: '1.0-1' },
      { label: 'Calificación promedio', value: avgScore, format: '1.1-2' },
    ];
  });
}
