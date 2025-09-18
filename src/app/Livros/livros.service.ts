import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Status } from '../enums/status.enum';
import { Conservacao } from '../enums/conservacao.enum';
import { LivroDTO } from './livro.dto';

export interface Livro {
  idLivro?: number;
  titulo: string;
  isbn: string;
  numeroPaginas: number;
  valorCompra: number;
  autor?: { id: number; nome?: string };
  editora?: { id: number; razaoSocial?: string };
  status: Status;
  conservacao: Conservacao;
}

@Injectable({
  providedIn: 'root'
})
export class LivrosService {
  private baseUrl = 'http://localhost:8080/livro';

  constructor(private http: HttpClient) {}

  listar(): Observable<Livro[]> {
    return this.http.get<Livro[]>(this.baseUrl);
  }

  criar(livro: LivroDTO): Observable<Livro> {
    return this.http.post<Livro>(this.baseUrl, livro);
  }

  atualizar(id: number, livro: LivroDTO): Observable<Livro> {
    return this.http.put<Livro>(`${this.baseUrl}/${id}`, livro);
  }

  remover(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
