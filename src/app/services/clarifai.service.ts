import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ClarifaiService {
  private apiKey = '3d19298f891f4a7d9f381444da0aafe5';
  private apiUrl = 'https://api.clarifai.com/v2/models/food-item-recognition/outputs';

  constructor(private http: HttpClient) {}

  async reconhecerAlimento(base64Image: string): Promise<string> {
    try {
      const body = {
        inputs: [
          {
            data: {
              image: { base64: base64Image }
            }
          }
        ]
      };

      const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Key ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
      });

      const data = await response.json();
      const conceitos = data.outputs?.[0]?.data?.concepts;
      if (conceitos && conceitos.length > 0) {
        const nomeIngles = conceitos[0].name;
        return this.traduzirIngrediente(nomeIngles);
      }

      throw new Error('Nenhum resultado encontrado');
    } catch (error) {
      console.error('Erro no Clarifai:', error);
      throw error;
    }
  }

  private traduzirIngrediente(termo: string): string {
    const dicionario: { [key: string]: string } = {
      banana: 'banana',
      apple: 'maçã',
      rice: 'arroz',
      bean: 'feijão',
      beef: 'carne bovina',
      pork: 'carne suína',
      chicken: 'frango',
      bread: 'pão',
      cheese: 'queijo',
      fish: 'peixe',
      tomato: 'tomate',
      potato: 'batata',
      lettuce: 'alface',
      corn: 'milho',
      egg: 'ovo',
      onion: 'cebola',
      milk: 'leite'
    };
    return dicionario[termo.toLowerCase()] || termo;
  }
}
