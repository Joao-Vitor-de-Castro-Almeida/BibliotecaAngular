import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink],
  template: `
    <nav class="navbar navbar-dark bg-dark px-3">
      <a class="navbar-brand" routerLink="/autores">Autores</a> |
      <a class="navbar-brand" routerLink="/editoras">Editoras</a> |
      <a class="navbar-brand" routerLink="/livros">Livros</a>
    </nav>
    <router-outlet></router-outlet>
  `
})
export class AppComponent {}
