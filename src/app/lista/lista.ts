import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Habitos } from '../habitos';
import { CardHabito } from '../card-habito/card-habito';

@Component({
  selector: 'app-lista',
  imports: [FormsModule, CardHabito],
  templateUrl: './lista.html',
  styleUrl: './lista.css',
})
export class Lista {
  servico = inject(Habitos);

  nome = '';
  impacto = 0;

  adicionar() {
    if (!this.nome.trim()) return;
    this.servico.adicionar(this.nome, this.impacto);
    this.nome = '';
    this.impacto = 0;
  }
}