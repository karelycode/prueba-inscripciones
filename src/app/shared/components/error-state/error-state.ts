import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

/** Aviso de error con un botón para reintentar la operación. */
@Component({
  selector: 'app-error-state',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="mx-auto max-w-lg rounded-xl border border-red-200 bg-red-50 p-6 text-center"
      role="alert"
    >
      <p class="font-semibold text-red-800">{{ title() }}</p>
      <p class="mt-1 text-sm text-red-700">{{ message() }}</p>
      <button
        type="button"
        class="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
        (click)="retry.emit()"
      >
        Reintentar
      </button>
    </div>
  `,
})
export class ErrorState {
  /** Título del aviso. */
  readonly title = input('No se pudo cargar la información');
  /** Detalle del error, listo para mostrar al usuario. */
  readonly message = input.required<string>();
  /** Se emite cuando el usuario pulsa "Reintentar". */
  readonly retry = output<void>();
}
