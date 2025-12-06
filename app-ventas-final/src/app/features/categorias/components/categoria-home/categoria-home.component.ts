import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-categoria-home.component',
  imports: [RouterOutlet],
  templateUrl: './categoria-home.component.html',
  styleUrl: './categoria-home.component.css',
})
export class CategoriaHomeComponent {

  private readonly router=inject(Router);

  irListado(){
    this.router.navigate(["home/categorias/listado"])
  }
  irRegistro(){
    this.router.navigate(["home/categorias/registro"])
  }

}
