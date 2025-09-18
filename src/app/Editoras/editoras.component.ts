import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EditorasService, Editora } from './editoras.service';

@Component({
  selector: 'app-editoras',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './editoras.component.html',
})
export class EditorasComponent implements OnInit {
  editoras: Editora[] = [];
  editoraEdit: Editora = { id: 0, razaoSocial: '', cnpj: '' };
  carregando = false;
  erro: string | null = null;

  constructor(private editorasService: EditorasService) {}

  ngOnInit(): void {
    this.listar();
  }

  listar(): void {
    this.carregando = true;
    this.erro = null;
    this.editorasService.listar().subscribe({
      next: data => { this.editoras = data; this.carregando = false; },
      error: err => { console.error(err); this.erro = 'Erro ao carregar editoras'; this.carregando = false; }
    });
  }

  novo(): void {
    this.editoraEdit = { id: 0, razaoSocial: '', cnpj: '' };
  }

  editar(editora: Editora): void {
    this.editoraEdit = { ...editora };
  }

  salvar(): void {
    this.carregando = true;
    this.erro = null;
    if (this.editoraEdit.id && this.editoraEdit.id > 0) {
      // Atualiza editora existente
      this.editorasService.atualizar(this.editoraEdit.id, {
        razaoSocial: this.editoraEdit.razaoSocial,
        cnpj: this.editoraEdit.cnpj
      }).subscribe({
        next: () => { this.listar(); this.novo(); },
        error: err => { console.error(err); this.erro = 'Erro ao atualizar editora'; this.carregando = false; }
      });
    } else {
      // Cria nova editora
      this.editorasService.criar({
        razaoSocial: this.editoraEdit.razaoSocial,
        cnpj: this.editoraEdit.cnpj
      }).subscribe({
        next: () => { this.listar(); this.novo(); },
        error: err => { console.error(err); this.erro = 'Erro ao criar editora'; this.carregando = false; }
      });
    }
  }

  excluir(id: number): void {
    if (confirm('Deseja realmente excluir esta editora?')) {
      this.carregando = true;
      this.editorasService.remover(id).subscribe({
        next: () => this.listar(),
        error: err => { console.error(err); this.erro = 'Erro ao remover editora'; this.carregando = false; }
      });
    }
  }
}
