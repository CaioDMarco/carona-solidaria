import { Component, input, output } from '@angular/core';
import { Carona } from '../../services/caronas';

// Define o componente responsável por exibir as informações de uma carona
// e permitir que o usuário realize ações sobre ela.
@Component({
selector: 'app-carona-card',
templateUrl: './carona-card.html',
styleUrl: './carona-card.css'
})
export class CaronaCard {

// Recebe do componente pai os dados da carona que serão exibidos no card.
// O required indica que essa informação é obrigatória para o funcionamento.
carona = input.required<Carona>();

// Avisa ao componente pai que o usuário deseja concluir ou desfazer
// uma carona, enviando o id para identificar qual deve ser alterada.
concluir = output<number>();

// Avisa ao componente pai que o usuário deseja remover uma carona,
// enviando o id para que ela seja identificada e excluída da lista.
remover = output<number>();
}