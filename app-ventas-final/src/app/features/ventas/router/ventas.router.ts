import { Routes } from '@angular/router';

export const VENTAS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('../components/venta-home/venta-home.component').then(
        (m) => m.VentaHomeComponent
      ),
    children: [
      {
        path: 'listado',
        loadComponent: () =>
          import(
            '../components/venta-listado/venta-listado.component'
          ).then((m) => m.VentaListadoComponent),
      },
      {
        path: 'registro',
        loadComponent: () =>
          import(
            '../components/venta-registro/venta-registro.component'
          ).then((m) => m.VentaRegistroComponent),
      },

      {
        path: 'registro/:id',
        loadComponent: () =>
          import(
            '../components/venta-registro/venta-registro.component'
          ).then((m) => m.VentaRegistroComponent),
      },
    ],
  },
];
