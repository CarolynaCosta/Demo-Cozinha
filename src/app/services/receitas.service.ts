// src/app/services/receitas.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReceitasService {
  // URL da API Vercel que você corrigiu
  private apiUrl = 'https://cozinha-api.vercel.app/api/receitas';

  // Injeta o HttpClient, que deve estar configurado no main.ts
  constructor(private http: HttpClient) { }

  /**
   * FUNÇÃO CORRIGIDA: Busca receitas na API Vercel.
   * O 'home.page.ts' chama esta função.
   * @param termo O alimento a ser buscado (Ex: 'frango', 'feijao').
   * @returns Observable de um array de receitas.
   */
  buscarReceitasPorAlimento(termo: string): Observable<any[]> {
    // Monta a URL com o parâmetro 'alimento'
    const url = `${this.apiUrl}?alimento=${termo}`;
    
    // Executa a requisição GET e espera um array de objetos (receitas)
    return this.http.get<any[]>(url);
  }
}