import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Mensaje que se muestra cuando no hay elementos para listar. */
@Component({
  selector: 'app-empty-state',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="rounded-xl border border-dashed border-slate-300 p-10 text-center text-slate-500">
      <p>{{ message() }}</p>
    </div>
  `,
})
export class EmptyState {
  /** Texto del mensaje. */
  readonly message = input('No hay información para mostrar.');
}
