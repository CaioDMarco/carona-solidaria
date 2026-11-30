import { Injectable } from '@angular/core';

export interface Carona {
  id: number;
  origem: string;
  destino: string;
  horario: string;
  vagas: number;
  concluida: boolean;
}

@Injectable({ providedIn: 'root' })
export class Caronas {
  caronas: Carona[] = [];

  constructor() {
    this.carregar();
  }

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

  alternarConcluida(id: number) {
    const carona = this.caronas.find(c => c.id === id);
    if (carona) {
      carona.concluida = !carona.concluida;
      this.salvar();
    }
  }

  remover(id: number) {
    this.caronas = this.caronas.filter(c => c.id !== id);
    this.salvar();
  }

  private salvar() {
    localStorage.setItem('caronas', JSON.stringify(this.caronas));
  }

  private carregar() {
    const texto = localStorage.getItem('caronas');
    if (texto) {
      this.caronas = JSON.parse(texto);
    }
  }
}
