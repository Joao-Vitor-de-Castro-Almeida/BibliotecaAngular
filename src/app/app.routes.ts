import { Routes } from '@angular/router';
import { LivroComponent } from './Livros/livros.component'; 
import { AutoresComponent } from './Autores/autores.component';
import { EditorasComponent } from './Editoras/editoras.component';

export const routes: Routes = [
  { path: '', redirectTo: 'livros', pathMatch: 'full' },
  { path: 'livros', component: LivroComponent }, 
  { path: 'autores', component: AutoresComponent },
  { path: 'editoras', component: EditorasComponent },
  { path: '**', redirectTo: 'livros' }
];
