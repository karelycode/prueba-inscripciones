import { ChangeDetectionStrategy, Component, model, signal } from '@angular/core';

@Component({
  selector: 'app-inscriptions-filters',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex items-center gap-4">
      <label class="flex-1">
        <span class="sr-only">Buscar curso</span>
        <input
          type="search"
          placeholder="Buscar..."
          class="w-full border-b border-slate-500 bg-[#f5f5f5] px-5 py-4 text-slate-700 placeholder:text-slate-500 focus:border-brand focus:outline-none"
          [value]="search()"
          (input)="search.set($any($event.target).value)"
        />
      </label>

      <button
        type="button"
        class="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#eef4f6] text-brand hover:bg-[#e1ecf0]"
        [attr.aria-expanded]="open()"
        aria-label="Mostrar filtros"
        (click)="open.set(!open())"
      >
        <svg
          viewBox="0 0 24 24"
          class="size-6"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
        >
          <path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0" />
          <circle cx="16" cy="6" r="2" />
          <circle cx="10" cy="12" r="2" />
          <circle cx="18" cy="18" r="2" />
        </svg>
      </button>
    </div>

    @if (open()) {
      <div class="mt-4 rounded-lg bg-[#f7fafb] p-4">
        <label class="flex items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            class="size-4 accent-brand"
            [checked]="onlyStarted()"
            (change)="onlyStarted.set($any($event.target).checked)"
          />
          Solo cursos iniciados
        </label>
      </div>
    }
  `,
})
export class InscriptionsFilters {
  readonly search = model('');
  readonly onlyStarted = model(false);
  protected readonly open = signal(false);
}
