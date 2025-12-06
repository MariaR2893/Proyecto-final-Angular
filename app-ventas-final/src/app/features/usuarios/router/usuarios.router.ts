import { Routes } from '@angular/router';


export const USUARIOS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('../components/usuario-home/usuario-home.component').then(
        (m) => m.UsuarioHomeComponent
      ),

    children: [
      {
        path: 'listado',
        loadComponent: () =>
          import(
            '../components/usuario-listado/usuario-listado.component'
          ).then((m) => m.UsuarioListadoComponent),
      },
      {
        path: 'registro',
        loadComponent: () =>
          import(
            '../components/usuario-registro/usuario-registro.component'
          ).then((m) => m.UsuarioRegistroComponent),
      },
      {
        path: 'registro/:id',
        loadComponent: () =>
          import(
            '../components/usuario-registro/usuario-registro.component'
          ).then((m) => m.UsuarioRegistroComponent),
      },
    ],
  },
];
