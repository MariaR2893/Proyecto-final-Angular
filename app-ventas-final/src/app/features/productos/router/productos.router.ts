import { Routes } from "@angular/router";

export const PRODUCTOS_ROUTES: Routes = [

 {
    path:'',
     loadComponent: () => import('../components/producto-home/producto-home.component')
          .then((m) => m.ProductoHomeComponent),
    children:[
        {
            path:'listado',
            loadComponent: () => import('../components/producto-listado/producto-listado.component')
            .then((m) => m.ProductoListadoComponent),
        },
        {
          path:'registro',
           loadComponent: () => import('../components/producto-registro/producto-registro.component')
            .then((m) => m.ProductoRegistroComponent),
        },

        {
          path:'registro/:id',
          loadComponent: () => import('../components/producto-registro/producto-registro.component')
            .then((m) => m.ProductoRegistroComponent),
        }
      ]
   }
]
