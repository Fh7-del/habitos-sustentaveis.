import { Component, input, output } from '@angular/core';
import { Habito } from '../habitos';

@Component({
  
  selector: 'app-card-habito',
  styleUrl: './card-habito.css',
  templateUrl: './card-habito.html',
})
export class CardHabito {
  habito = input.required<Habito>();
  concluir = output<number>();
  remover = output<number>();
}
