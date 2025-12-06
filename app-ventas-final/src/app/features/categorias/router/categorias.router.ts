import { Routes } from '@angular/router';

export const CATEGORIAS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('../components/categoria-home/categoria-home.component').then(
        (m) => m.CategoriaHomeComponent
      ),
    children: [
      {
        path: 'listado',
        loadComponent: () =>
          import(
            '../components/categoria-listado/categoria-listado.component'
          ).then((m) => m.CategoriaListadoComponent),
      },
      {
        path: 'registro',
        loadComponent: () =>
          import(
            '../components/categoria-registro/categoria-registro.component'
          ).then((m) => m.CategoriaRegistroComponent),
      },

      {
        path: 'registro/:id',
        loadComponent: () =>
          import(
            '../components/categoria-registro/categoria-registro.component'
          ).then((m) => m.CategoriaRegistroComponent),
      },
    ],
  },
];
