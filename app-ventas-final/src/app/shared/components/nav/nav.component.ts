import { Component } from '@angular/core';

import { RouterLink } from "@angular/router";
import { MenuService } from '../../services/menu.service';

@Component({
  selector: 'app-nav',
  imports: [RouterLink],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.scss'
})
export class NavComponent {
  constructor(private menuService: MenuService) { }
  isShoMenu() {
    this.menuService.toggleMenu();
  }
}
