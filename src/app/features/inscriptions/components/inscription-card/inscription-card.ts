import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { Inscription } from '../../../../core/models/inscription.model';

/** Tarjeta de un curso inscrito: imagen (o inicial), nombre, avance y calificación. */
@Component({
  selector: 'app-inscription-card',
  imports: [DecimalPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './inscription-card.html',
})
export class InscriptionCard {
  /** Inscripción que se muestra. */
  readonly inscription = input.required<Inscription>();

  /** Sector del curso; su color se usa en el fondo de la imagen y en la barra. */
  protected readonly sector = computed(() => this.inscription().course.sector);
  /** `true` cuando el avance llega al 100 %. */
  protected readonly isCompleted = computed(() => this.inscription().advance >= 100);
  /** Avance limitado al rango 0–100, para la barra de progreso. */
  protected readonly progress = computed(() =>
    Math.min(100, Math.max(0, this.inscription().advance)),
  );
  /** Inicial del curso; se muestra cuando no hay imagen. */
  protected readonly initial = computed(() =>
    this.inscription().course.name.trim().charAt(0).toUpperCase(),
  );
}
