import { Component, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Habitos } from '../habitos';

@Component({
  selector: 'app-impacto',
  imports: [FormsModule],
  templateUrl: './impacto.html',
  styleUrl: './impacto.css',
})
export class Impacto {
  servico = inject(Habitos);

  total = computed(() => this.servico.habitos().length);

  concluidos = computed(() =>
    this.servico.habitos().filter(h => h.concluido).length
  );

  impactoTotal = computed(() =>
    this.servico.habitos()
      .filter(h => h.concluido)
      .reduce((soma, h) => soma + h.impacto, 0)
  );

  percentual = computed(() => {
    const meta = this.servico.meta();
    if (meta <= 0) return 0;
    return Math.min(100, Math.round((this.impactoTotal() / meta) * 100));
  });
}