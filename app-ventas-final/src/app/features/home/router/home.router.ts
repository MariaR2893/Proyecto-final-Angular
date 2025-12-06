import { Routes } from "@angular/router";

export const HOME_ROUTES: Routes = [

  {
    path: '',
    loadComponent: () => import('../components/home.component').then(m => m.HomeComponent),

    children: [
      {
        path: 'categorias',
        loadChildren: () => import('../../categorias/router/categorias.router').then(m => m.CATEGORIAS_ROUTES)
      },
      {
        path: 'productos',
        loadChildren: () => import('../../productos/router/productos.router').then(m => m.PRODUCTOS_ROUTES)
      },
      {
        path: 'clientes',
        loadChildren: () => import('../../clientes/router/clientes.router').then(m => m.CLIENTES_ROUTES)
      },
      {
        path: 'usuarios',
        loadChildren: () => import('../../usuarios/router/usuarios.router').then(m => m.USUARIOS_ROUTES)
      },
            {
        path: 'ventas',
        loadChildren: () => import('../../ventas/router/ventas.router').then(m => m.VENTAS_ROUTES)
      }
    ]
  }
]
