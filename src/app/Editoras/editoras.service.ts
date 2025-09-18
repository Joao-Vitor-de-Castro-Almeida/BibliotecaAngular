import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Editora {
  id: number;
  razaoSocial: string;
  cnpj: string;
}

@Injectable({
  providedIn: 'root'
})
export class EditorasService {
  private baseUrl = 'http://localhost:8080/editora';

  constructor(private http: HttpClient) {}

  listar(): Observable<Editora[]> {
    return this.http.get<Editora[]>(this.baseUrl);
  }

  criar(editora: Partial<Editora>): Observable<Editora> {
    return this.http.post<Editora>(this.baseUrl, editora);
  }

  atualizar(id: number, editora: Partial<Editora>): Observable<Editora> {
    return this.http.put<Editora>(`${this.baseUrl}/${id}`, editora);
  }

  remover(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
