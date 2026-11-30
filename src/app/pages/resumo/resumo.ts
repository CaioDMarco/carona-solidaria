import { Component, inject } from '@angular/core';
import { Caronas } from '../../services/caronas';

// Configura a página responsável por apresentar o resumo das caronas
// e os resultados dos cálculos realizados pelo sistema.
@Component({
  selector: 'app-resumo',
  templateUrl: './resumo.html',
  styleUrl: './resumo.css'
})
export class Resumo {

  // Acessa o service para utilizar a lista de caronas cadastradas
  // e consultar quais delas já foram concluídas.
  servico = inject(Caronas);

  // Consideramos uma distância média de 10 km por carona.
  // Esse valor foi definido como estimativa pela dupla.
  kmPorCarona = 10;

  // Média de 117 gramas de CO2e por quilômetro, baseada no estudo
  // do ICCT publicado em março de 2025, na página 3.
  // Fonte: https://theicct.org/wp-content/uploads/2025/03/ID-304-%E2%80%93-Brazil-CO2_working-paper_final.pdf
  gramasCo2PorKm = 117;

  // Calcula a emissão estimada de CO2e por carro em uma carona.
  // A divisão por 1000 converte o resultado de gramas para quilogramas.
  get kgCo2PorCarro() {
    return (this.kmPorCarona * this.gramasCo2PorKm) / 1000;
  }

  // Filtra a lista de caronas e retorna somente aquelas
  // que foram marcadas como concluídas.
  get realizadas() {
    return this.servico.caronas.filter(c => c.concluida);
  }

  // Soma a quantidade de vagas das caronas concluídas,
  // utilizando esse resultado como estimativa de carros evitados.
  get carrosEvitados() {
    return this.realizadas.reduce((total, c) => total + c.vagas, 0);
  }

  // Calcula a quantidade estimada de CO2e evitado multiplicando
  // os carros evitados pela emissão considerada por carro.
  // O toFixed(1) limita o resultado a uma casa decimal
  // e o Number transforma o valor novamente em número.
  get co2Evitado() {
    return Number((this.carrosEvitados * this.kgCo2PorCarro).toFixed(1));
  }
}