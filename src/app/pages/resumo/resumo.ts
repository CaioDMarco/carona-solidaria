import { Component, inject } from '@angular/core';
import { Caronas } from '../../services/caronas';

@Component({
  selector: 'app-resumo',
  templateUrl: './resumo.html',
  styleUrl: './resumo.css'
})
export class Resumo {
  servico = inject(Caronas);
  kgCo2PorCarro = 2;

  get realizadas() {
    return this.servico.caronas.filter(c => c.concluida);
  }
  get carrosEvitados() {
    return this.realizadas.reduce((total, c) => total + c.vagas, 0);
  }
  get co2Evitado() {
    return this.carrosEvitados * this.kgCo2PorCarro;
  }
}