import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

// Configura os recursos e serviços que serão utilizados globalmente
// durante o funcionamento da aplicação.
export const appConfig: ApplicationConfig = {
  providers: [
    // Ativa os mecanismos de captura de erros que acontecem no navegador.
    provideBrowserGlobalErrorListeners(),

    // Disponibiliza o sistema de rotas e conecta os caminhos definidos
    // em app.routes.ts para permitir a navegação entre as páginas.
    provideRouter(routes)
  ]
};