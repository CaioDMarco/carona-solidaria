import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Resumo } from './pages/resumo/resumo';

// Define os caminhos de navegação da aplicação e qual página
// será exibida quando o usuário acessar cada endereço.
export const routes: Routes = [
  // Página inicial, responsável pelo cadastro e gerenciamento das caronas.
  { path: '', component: Home },

  // Página que apresenta o resumo dos resultados e do impacto das caronas.
  { path: 'resumo', component: Resumo },
];