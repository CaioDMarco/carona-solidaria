import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

// Define o componente principal da aplicação, responsável por carregar
// a estrutura geral e permitir a navegação entre as páginas.
@Component({
  // Importa os recursos de navegação utilizados no arquivo app.html.
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {

  // Cria um sinal que guarda o título da aplicação.
  // O signal permite armazenar um valor que pode ser acompanhado pelo Angular.
  protected readonly title = signal('carona-solidaria');
}