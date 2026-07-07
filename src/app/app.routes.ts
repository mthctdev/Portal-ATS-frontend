import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'vagas',
    pathMatch: 'full'
  },
  {
    path: 'vagas',
    loadComponent: () => import('./features/candidate/pages/vagas-lista/vagas-lista.component').then(m => m.VagasListaComponent)
  },
  {
    path: 'vagas/:id',
    loadComponent: () => import('./features/candidate/pages/vaga-detalhe/vaga-detalhe.component').then(m => m.VagaDetalheComponent)
  }
];