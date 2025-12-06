import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-usuario-home.component',
  imports: [RouterOutlet],
  templateUrl: './usuario-home.component.html',
  styleUrl: './usuario-home.component.css',
})
export class UsuarioHomeComponent {

    private readonly router=inject(Router);

  irListado(){
    this.router.navigate(["home/usuarios/listado"])
  }
  irRegistro(){
    this.router.navigate(["home/usuarios/registro"])
  }

}
