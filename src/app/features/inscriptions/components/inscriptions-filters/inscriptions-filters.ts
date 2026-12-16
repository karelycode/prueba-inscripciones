import { ChangeDetectionStrategy, Component, model } from '@angular/core';

@Component({
  selector: 'app-inscriptions-filters',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <label class="block">
      <span class="sr-only">Buscar curso</span>
      <input
        type="search"
        placeholder="Buscar..."
        class="w-full border-b border-slate-500 bg-[#f5f5f5] px-5 py-4 text-slate-700 placeholder:text-slate-500 focus:border-brand focus:outline-none"
        [value]="search()"
        (input)="search.set($any($event.target).value)"
      />
    </label>
  `,
})
export class InscriptionsFilters {
  readonly search = model('');
}
