import { Injectable } from '@angular/core';

// A interface Carona define quais informações cada carona precisa ter.
// O id identifica cada carona, origem e destino guardam os locais,
// horario informa quando ela acontece, vagas indica os lugares disponíveis
// e concluida informa se a carona já foi finalizada.
export interface Carona {
  id: number;
  origem: string;
  destino: string;
  horario: string;
  vagas: number;
  concluida: boolean;
}

// Esse service fica disponível em toda a aplicação, permitindo que
// diferentes telas utilizem a mesma lista de caronas.
@Injectable({ providedIn: 'root' })
export class Caronas {
  caronas: Carona[] = [];

  // Quando o service é iniciado, chamamos carregar() para recuperar
  // as caronas que foram salvas anteriormente no navegador.
  constructor() {
    this.carregar();
  }

  // Adiciona uma nova carona à lista, criando um id único com Date.now().
  // A nova carona começa com o status de não concluída e, depois de ser
  // adicionada, chamamos salvar() para guardar a lista atualizada.
  adicionar(origem: string, destino: string, horario: string, vagas: number) {
    this.caronas.push({
      id: Date.now(),
      origem,
      destino,
      horario,
      vagas,
      concluida: false
    });
    this.salvar();
  }

  // Procura uma carona pelo id e altera seu status entre concluída e não concluída.
  // Depois da alteração, salvamos novamente para manter essa informação
  // atualizada mesmo quando a aplicação for fechada.
  alternarConcluida(id: number) {
    const carona = this.caronas.find(c => c.id === id);
    if (carona) {
      carona.concluida = !carona.concluida;
      this.salvar();
    }
  }

  // Remove da lista a carona que possui o id informado.
  // O filter cria uma nova lista sem a carona removida e salvamos
  // o resultado para que ela não apareça novamente ao abrir o aplicativo.
  remover(id: number) {
    this.caronas = this.caronas.filter(c => c.id !== id);
    this.salvar();
  }

  // Transforma a lista de caronas em um texto no formato JSON usando
  // JSON.stringify(), pois o localStorage armazena informações como texto.
  // Assim, conseguimos manter os dados salvos no próprio navegador.
  private salvar() {
    localStorage.setItem('caronas', JSON.stringify(this.caronas));
  }

  // Recupera do localStorage o texto que contém as caronas salvas anteriormente.
  // O if verifica se existe algum dado salvo antes de tentar convertê-lo.
  // Com JSON.parse(), transformamos o texto JSON novamente em uma lista
  // que o sistema consegue utilizar normalmente.
  private carregar() {
    const texto = localStorage.getItem('caronas');
    if (texto) {
      this.caronas = JSON.parse(texto);
    }
  }
}