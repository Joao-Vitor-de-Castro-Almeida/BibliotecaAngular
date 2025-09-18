import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LivrosService } from './livros.service';
import { AutoresService, Autor } from '../Autores/autores.service';
import { EditorasService, Editora } from '../Editoras/editoras.service';
import { Status, StatusLabel } from '../enums/status.enum';
import { Conservacao, ConservacaoLabel } from '../enums/conservacao.enum';
import { Livro } from './livros.service';

@Component({
  selector: 'app-livros',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './livros.component.html'
})
export class LivroComponent implements OnInit {

  livros: Livro[] = [];
  autores: Autor[] = [];
  editoras: Editora[] = [];
  livroEdit: any = { status: Status.LENDO, conservacao: Conservacao.BOM };

  carregando = false;
  erro: string | null = null;

  statusOptions = StatusLabel;
  conservacaoOptions = ConservacaoLabel;

  constructor(
    private livrosService: LivrosService,
    private autoresService: AutoresService,
    private editorasService: EditorasService
  ) {}

  ngOnInit(): void {
    this.autoresService.listar().subscribe(a => {
      this.autores = a;
      this.editorasService.listar().subscribe(e => {
        this.editoras = e;
        this.listar();
      });
    });
  }

  listar(): void {
    this.carregando = true;
    this.erro = null;

    this.livrosService.listar().subscribe({
      next: (livros: any[]) => {
        this.livros = livros.map(l => ({
          ...l,
          autor: typeof l.autor === 'number' ? this.autores.find(a => a.id === l.autor) : l.autor,
          editora: typeof l.editora === 'number' ? this.editoras.find(e => e.id === l.editora) : l.editora
        }));
        this.carregando = false;
      },
      error: err => {
        console.error(err);
        this.erro = 'Erro ao carregar livros';
        this.carregando = false;
      }
    });
  }

  novo(): void {
    this.livroEdit = { status: Status.LENDO, conservacao: Conservacao.BOM };
  }

  editar(livro: any): void {
    this.livroEdit = { ...livro };
  }

  salvar(): void {
    if (!this.livroEdit.autor || !this.livroEdit.editora) return;

    const livroParaSalvar = {
      idLivro: this.livroEdit.idLivro,
      titulo: this.livroEdit.titulo,
      isbn: this.livroEdit.isbn,
      numeroPaginas: this.livroEdit.numeroPaginas,
      valorCompra: this.livroEdit.valorCompra,
      autor: this.livroEdit.autor.id,
      editora: this.livroEdit.editora.id,
      status: this.livroEdit.status,
      conservacao: this.livroEdit.conservacao
    };

    this.carregando = true;
    this.erro = null;

    if (livroParaSalvar.idLivro) {
      this.livrosService.atualizar(livroParaSalvar.idLivro, livroParaSalvar).subscribe({
        next: () => { this.listar(); this.novo(); },
        error: err => { console.error(err); this.erro = 'Erro ao atualizar livro'; this.carregando = false; }
      });
    } else {
      this.livrosService.criar(livroParaSalvar).subscribe({
        next: () => { this.listar(); this.novo(); },
        error: err => { console.error(err); this.erro = 'Erro ao criar livro'; this.carregando = false; }
      });
    }
  }

  excluir(id: number): void {
    if (confirm('Deseja realmente excluir este livro?')) {
      this.carregando = true;
      this.livrosService.remover(id).subscribe({
        next: () => this.listar(),
        error: err => { console.error(err); this.erro = 'Erro ao remover livro'; this.carregando = false; }
      });
    }
  }

  getStatusLabel(status: Status): string {
    return StatusLabel[status];
  }

  getConservacaoLabel(cons: Conservacao): string {
    return ConservacaoLabel[cons];
  }

  getStatusKeys(): Status[] {
    return Object.keys(Status).filter(k => !isNaN(Number(k))).map(k => Number(k) as Status);
  }

  getConservacaoKeys(): Conservacao[] {
    return Object.keys(Conservacao).filter(k => !isNaN(Number(k))).map(k => Number(k) as Conservacao);
  }
}
