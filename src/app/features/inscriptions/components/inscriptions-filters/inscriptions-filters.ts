import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';

import { Sector } from '../../../../core/models/inscription.model';

@Component({
  selector: 'app-inscriptions-filters',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-col gap-3 sm:flex-row">
      <label class="flex-1">
        <span class="sr-only">Buscar curso</span>
        <input
          type="search"
          placeholder="Buscar curso…"
          class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
          [value]="search()"
          (input)="search.set($any($event.target).value)"
        />
      </label>

      <label class="sm:w-64">
        <span class="sr-only">Filtrar por sector</span>
        <select
          class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
          [value]="sectorId() ?? ''"
          (change)="onSectorChange($any($event.target).value)"
        >
          <option value="">Todos los sectores</option>
          @for (sector of sectors(); track sector.id) {
            <option [value]="sector.id">{{ sector.name }}</option>
          }
        </select>
      </label>
    </div>
  `,
})
export class InscriptionsFilters {
  readonly sectors = input.required<Sector[]>();
  readonly search = model('');
  readonly sectorId = model<number | null>(null);

  protected onSectorChange(value: string): void {
    this.sectorId.set(value ? Number(value) : null);
  }
}
