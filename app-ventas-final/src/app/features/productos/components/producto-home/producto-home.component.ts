import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-producto-home.component',
  imports: [RouterOutlet],
  templateUrl: './producto-home.component.html',
  styleUrl: './producto-home.component.css',
})
export class ProductoHomeComponent {

   private readonly router=inject(Router);

  irListado(){
    this.router.navigate(["home/productos/listado"])
  }
  irRegistro(){
    this.router.navigate(["home/productos/registro"])
  }
}
