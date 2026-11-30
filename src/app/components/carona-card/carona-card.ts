import { Component, input, output } from '@angular/core';
import { Carona } from '../../services/caronas';

@Component({
  selector: 'app-carona-card',
  templateUrl: './carona-card.html',
  styleUrl: './carona-card.css'
})
export class CaronaCard {
  carona = input.required<Carona>();
  concluir = output<number>();
  remover = output<number>();
}