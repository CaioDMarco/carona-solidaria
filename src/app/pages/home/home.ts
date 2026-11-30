import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Caronas } from '../../services/caronas';
import { CaronaCard } from '../../components/carona-card/carona-card';

// Configura a página inicial e informa quais recursos e componentes
// serão utilizados no formulário e na exibição das caronas.
@Component({
selector: 'app-home',
imports: [FormsModule, CaronaCard],
templateUrl: './home.html',
styleUrl: './home.css'
})
export class Home {

// Permite acessar o service de caronas, que contém a lista
// compartilhada e as funções para adicionar, alterar e remover caronas.
servico = inject(Caronas);

// Essas variáveis guardam temporariamente as informações digitadas
// pelo usuário no formulário antes de cadastrar uma nova carona.
origem = '';
destino = '';
horario = '';
vagas = 1;

// Verifica se a origem e o destino foram preenchidos antes de cadastrar.
// Depois, envia as informações para o service adicionar a carona
// e limpa os campos do formulário para permitir um novo cadastro.
adicionar() {
if (!this.origem || !this.destino) return;
this.servico.adicionar(this.origem, this.destino, this.horario, this.vagas);
this.origem = '';
this.destino = '';
this.horario = '';
this.vagas = 1;
}