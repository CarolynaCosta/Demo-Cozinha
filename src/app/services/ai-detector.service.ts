// src/app/services/ai-detector.service.ts

import { Injectable } from '@angular/core';
import { Observable } from 'rxjs'; // Só precisamos do Observable agora

@Injectable({
  providedIn: 'root'
})
export class AiDetectorService {

  constructor() { }

  /**
   * Simula a detecção de IA e traduz o resultado para um termo em Português.
   * Usa setTimeout nativo para garantir que a assincronicidade funcione.
   * @returns Observable que emite o nome do alimento em Português após 1.5s.
   */
  detectarETraduzir(imageData: string): Observable<string> {
    
    // Lista de alimentos para simulação
    const alimentosDeTeste = ['feijao', 'frango', 'banana', 'peixe', 'arroz'];
    const alimentoDetectadoEmPortugues = alimentosDeTeste[Math.floor(Math.random() * alimentosDeTeste.length)];
    
    // Cria um novo Observable para simular a chamada assíncrona da API de IA
    return new Observable(observer => {
      
      // Simula o tempo de processamento da IA (1.5 segundos)
      setTimeout(() => {
        
        console.log(`[Detector IA - SIMULAÇÃO] Alimento detectado: ${alimentoDetectadoEmPortugues}`);
        
        // Emite o valor e finaliza o Observable
        observer.next(alimentoDetectadoEmPortugues);
        observer.complete();
        
      }, 1500); // 1500ms de atraso
    });
  }
}