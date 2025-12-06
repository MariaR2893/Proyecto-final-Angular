import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-venta-home.component',
  imports: [RouterOutlet],
  templateUrl: './venta-home.component.html',
  styleUrl: './venta-home.component.css',
})
export class VentaHomeComponent {

     private readonly router=inject(Router);

  irListado(){
    this.router.navigate(["home/ventas/listado"])
  }
  irRegistro(){
    this.router.navigate(["home/ventas/registro"])
  }
}
