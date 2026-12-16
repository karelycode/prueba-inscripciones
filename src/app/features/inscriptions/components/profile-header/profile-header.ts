import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/** Cabecera del perfil: avatar con la inicial, saludo, nombre y correo del usuario. */
@Component({
  selector: 'app-profile-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="flex flex-col items-center gap-6 bg-[#f0f6f8] px-8 py-10 sm:flex-row sm:px-32">
      <!-- Avatar con mancha de color detrás -->
      <div class="relative size-36 shrink-0">
        <div
          class="absolute inset-0 -translate-x-1 rotate-12 scale-105 rounded-full bg-linear-to-br from-orange-400 via-amber-300 to-teal-400"
          aria-hidden="true"
        ></div>
        <div
          class="relative flex size-full items-center justify-center rounded-full bg-brand-green text-6xl font-light text-white"
        >
          {{ initial() }}
        </div>
      </div>

      <div class="text-center sm:text-left">
        <p class="text-brand">¡Hola!</p>
        <p class="text-2xl italic text-brand">{{ name() }}</p>
        <p class="text-sm text-brand/80">{{ email() }}</p>
      </div>
    </section>
  `,
})
export class ProfileHeader {
  /** Nombre completo del usuario. */
  readonly name = input.required<string>();
  /** Correo del usuario. */
  readonly email = input('');
  /** Inicial del nombre, que se muestra en el avatar. */
  protected readonly initial = computed(() => this.name().trim().charAt(0).toUpperCase());
}
