import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Autor {
  id: number;
  nome: string;
  documentoPessoal: string;
}

@Injectable({
  providedIn: 'root'
})
export class AutoresService {
  private baseUrl = 'http://localhost:8080/autor';


  constructor(private http: HttpClient) {}

  listar(): Observable<Autor[]> {
    return this.http.get<Autor[]>(this.baseUrl);
  }

  criar(autor: Partial<Autor>): Observable<Autor> {
    return this.http.post<Autor>(this.baseUrl, autor);
  }

  atualizar(id: number, autor: Partial<Autor>): Observable<Autor> {
    return this.http.put<Autor>(`${this.baseUrl}/${id}`, autor);
  }

  remover(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
