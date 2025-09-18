import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AutoresService, Autor } from './autores.service';

@Component({
  selector: 'app-autores',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './autores.component.html',
})
export class AutoresComponent implements OnInit {
  autores: Autor[] = [];
  autorEdit: Autor = { id: 0, nome: '', documentoPessoal: '' };
  carregando = false;
  erro: string | null = null;

  constructor(private autoresService: AutoresService) {}

  ngOnInit(): void {
    this.listar();
  }

  listar(): void {
    this.carregando = true;
    this.erro = null;
    this.autoresService.listar().subscribe({
      next: data => { this.autores = data; this.carregando = false; },
      error: err => { console.error(err); this.erro = 'Erro ao carregar autores'; this.carregando = false; }
    });
  }

  novo(): void {
    this.autorEdit = { id: 0, nome: '', documentoPessoal: '' };
  }

  editar(autor: Autor): void {
    this.autorEdit = { ...autor };
  }

  salvar(): void {
    this.carregando = true;
    this.erro = null;
    if (this.autorEdit.id && this.autorEdit.id > 0) {
      this.autoresService.atualizar(this.autorEdit.id, {
        nome: this.autorEdit.nome,
        documentoPessoal: this.autorEdit.documentoPessoal
      }).subscribe({
        next: () => { this.listar(); this.novo(); },
        error: err => { console.error(err); this.erro = 'Erro ao atualizar autor'; this.carregando = false; }
      });
    } else {
      this.autoresService.criar({
        nome: this.autorEdit.nome,
        documentoPessoal: this.autorEdit.documentoPessoal
      }).subscribe({
        next: () => { this.listar(); this.novo(); },
        error: err => { console.error(err); this.erro = 'Erro ao criar autor'; this.carregando = false; }
      });
    }
  }

  excluir(id: number): void {
    if (confirm('Deseja realmente excluir este autor?')) {
      this.carregando = true;
      this.autoresService.remover(id).subscribe({
        next: () => this.listar(),
        error: err => { console.error(err); this.erro = 'Erro ao remover autor'; this.carregando = false; }
      });
    }
  }
}
