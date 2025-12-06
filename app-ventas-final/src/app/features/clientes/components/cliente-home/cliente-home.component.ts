import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-cliente-home.component',
  imports: [RouterOutlet],
  templateUrl: './cliente-home.component.html',
  styleUrl: './cliente-home.component.css',
})
export class ClienteHomeComponent {

    private readonly router=inject(Router);

  irListado(){
    this.router.navigate(["home/clientes/listado"])
  }
  irRegistro(){
    this.router.navigate(["home/clientes/registro"])
  }

}
