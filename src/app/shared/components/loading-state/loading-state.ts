import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-loading-state',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="flex flex-col items-center justify-center gap-3 py-16 text-slate-500"
      role="status"
      aria-live="polite"
    >
      <span
        class="size-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600"
      ></span>
      <p class="text-sm">{{ message() }}</p>
    </div>
  `,
})
export class LoadingState {
  readonly message = input('Cargando…');
}
