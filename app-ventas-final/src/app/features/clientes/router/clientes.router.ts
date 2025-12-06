import { Routes } from '@angular/router';

export const CLIENTES_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('../components/cliente-home/cliente-home.component').then(
        (m) => m.ClienteHomeComponent
      ),

    children: [
      {
        path: 'listado',
        loadComponent: () =>
          import(
            '../components/cliente-listado/cliente-listado.component'
          ).then((m) => m.ClienteListadoComponent),
      },
      {
        path: 'registro',
        loadComponent: () =>
          import(
            '../components/cliente-registro/cliente-registro.component'
          ).then((m) => m.ClienteRegistroComponent),
      },
      {
        path: 'registro/:id',
        loadComponent: () =>
          import(
            '../components/cliente-registro/cliente-registro.component'
          ).then((m) => m.ClienteRegistroComponent),
      },
    ],
  },
];
