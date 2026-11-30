import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Caronas } from '../../services/caronas';
import { CaronaCard } from '../../components/carona-card/carona-card';

@Component({
  selector: 'app-home',
  imports: [FormsModule, CaronaCard],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  servico = inject(Caronas);
  origem = '';
  destino = '';
  horario = '';
  vagas = 1;

  adicionar() {
    if (!this.origem || !this.destino) return;
    this.servico.adicionar(this.origem, this.destino, this.horario, this.vagas);
    this.origem = '';
    this.destino = '';
    this.horario = '';
    this.vagas = 1;
  }
}