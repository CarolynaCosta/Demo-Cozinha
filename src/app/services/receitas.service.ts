import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReceitasService {
  private baseUrl = 'https://cozinha-api.vercel.app/receitas';

  constructor(private http: HttpClient) {}

  async buscarPorIngrediente(ingrediente: string): Promise<any[]> {
    try {
      const url = `${this.baseUrl}?ingrediente=${encodeURIComponent(ingrediente)}`;
      const resposta = await firstValueFrom(this.http.get<any[]>(url));
      return resposta;
    } catch (erro) {
      console.error('Erro ao buscar receitas:', erro);
      throw erro;
    }
  }
}
