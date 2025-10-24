import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from 'src/environments/environment';

interface ClarifaiResponse {
  outputs?: Array<{
    data?: {
      concepts?: Array<{ name?: string; value?: number }>;
    };
  }>;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private clarifaiKey = environment.clarifaiApiKey;

  constructor(private http: HttpClient) {}

  async identificarImagem(dataUrlOrBase64: string): Promise<{ nome: string; confianca: number } | null> {
  try {
    let base64 = dataUrlOrBase64;
    if (base64.startsWith('data:')) {
      base64 = base64.split(',')[1];
    }

    const body = {
      inputs: [
        {
          data: { image: { base64 } }
        }
      ]
    };

    const response = await fetch('https://api.clarifai.com/v2/models/food-item-recognition/outputs', {
      method: 'POST',
      headers: {
        'Authorization': `Key ${this.clarifaiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(body)
    });

    const text = await response.text();
    console.log('🔍 Resposta Clarifai (texto bruto):', text);

    if (!response.ok) {
      console.error('❌ Erro na Clarifai:', response.status, text);
      return null;
    }

    const data: ClarifaiResponse = JSON.parse(text);
    const top = data.outputs?.[0]?.data?.concepts?.[0];
    if (!top) return null;

    console.log('🍌 Alimento detectado:', top.name, 'com confiança de', top.value);
    return { nome: top.name || '', confianca: top.value || 0 };
  } catch (err) {
    console.error('⚠️ Erro ao identificar imagem:', err);
    return null;
  }
}


  // 🍽️ Função que busca receitas relacionadas ao alimento
  async buscarReceitas(alimento: string): Promise<any[]> {
    const termo = (alimento || '').toLowerCase().trim();

    try {
      // 🔧 Caminho CORRETO — busca o arquivo dentro da pasta assets
      const url = 'assets/api/receitas.json';
      const todas: any = await firstValueFrom(this.http.get(url));

      const lista: any[] = Array.isArray(todas) ? todas : (todas.receitas || todas);
      if (!Array.isArray(lista)) return [];

      return lista.filter(r => {
        const nome = (r.nome || r.titulo || '').toString().toLowerCase();
        return nome.includes(termo);
      });
    } catch (err) {
      console.error('❌ Erro ao buscar receitas:', err);
      return [];
    }
  }
}
