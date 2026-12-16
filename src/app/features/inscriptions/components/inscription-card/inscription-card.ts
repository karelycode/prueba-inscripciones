import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { Inscription } from '../../../../core/models/inscription.model';

@Component({
  selector: 'app-inscription-card',
  imports: [DecimalPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './inscription-card.html',
})
export class InscriptionCard {
  readonly inscription = input.required<Inscription>();

  protected readonly sector = computed(() => this.inscription().course.sector);
  protected readonly isCompleted = computed(() => this.inscription().advance >= 100);
  protected readonly progress = computed(() =>
    Math.min(100, Math.max(0, this.inscription().advance)),
  );
  protected readonly initial = computed(() =>
    this.inscription().course.name.trim().charAt(0).toUpperCase(),
  );
}
