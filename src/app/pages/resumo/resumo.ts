import { Component, inject } from '@angular/core';
import { Caronas } from '../../services/caronas';

@Component({
  selector: 'app-resumo',
  templateUrl: './resumo.html',
  styleUrl: './resumo.css'
})
export class Resumo {
  servico = inject(Caronas);

  kmPorCarona = 10;
  gramasCo2PorKm = 117;

  get kgCo2PorCarro() {
    return (this.kmPorCarona * this.gramasCo2PorKm) / 1000;
  }

  get realizadas() {
    return this.servico.caronas.filter(c => c.concluida);
  }

  get carrosEvitados() {
    return this.realizadas.reduce((total, c) => total + c.vagas, 0);
  }

  get co2Evitado() {
    return Number((this.carrosEvitados * this.kgCo2PorCarro).toFixed(1));
  }
}