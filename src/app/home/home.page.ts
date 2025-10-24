import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AlertController } from '@ionic/angular';
import { Camera, CameraResultType } from '@capacitor/camera';
import { ClarifaiService } from '../services/clarifai.service';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, FormsModule],
})
export class HomePage {
  imagemBase64: string | null = null;
  resultado: string | null = null;
  receitas: any[] = [];
  termoBusca: string = '';
  buscando = false;

  private apiReceitas = 'https://cozinha-api.vercel.app/receitas';

  constructor(
    private http: HttpClient,
    private alertCtrl: AlertController,
    private clarifai: ClarifaiService
  ) {}

  async tirarFoto() {
    try {
      this.buscando = true;
      this.resultado = null;

      const imagem = await Camera.getPhoto({
        quality: 90,
        resultType: CameraResultType.Base64,
      });

      this.imagemBase64 = imagem.base64String || null;

      if (this.imagemBase64) {
        const alimento = await this.clarifai.reconhecerAlimento(this.imagemBase64);
        this.resultado = alimento;
        this.buscarReceitas(alimento);
      }
    } catch (error) {
      console.error(error);
      this.mostrarAlerta('Erro ao reconhecer o alimento.');
    } finally {
      this.buscando = false;
    }
  }

  buscarReceitas(ingrediente?: string) {
    const termo = ingrediente || this.termoBusca.trim();
    if (!termo) return;

    // Função para normalizar (remove acentos e deixa minúsculo)
    const normalizar = (texto: string) =>
      texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

    this.buscando = true;

    this.http.get<any[]>(`${this.apiReceitas}?ingrediente=${encodeURIComponent(termo)}`).subscribe({
      next: (dados) => {
        const termoNormalizado = normalizar(termo);

        // Filtra as receitas mesmo se tiver acentos diferentes
        this.receitas = dados.filter((r) =>
          Array.isArray(r.ingredientes) &&
          r.ingredientes.some((i: string) =>
            normalizar(i).includes(termoNormalizado)
          )
        );

        if (this.receitas.length === 0) {
          this.mostrarAlerta(`Nenhuma receita encontrada para "${termo}".`);
        }
      },
      error: (err) => {
        console.error(err);
        this.mostrarAlerta('Erro ao buscar receitas.');
      },
      complete: () => (this.buscando = false),
    });
  }

  limparImagem() {
    this.imagemBase64 = null;
    this.resultado = null;
    this.receitas = [];
    this.termoBusca = '';
  }

  async mostrarAlerta(msg: string) {
    const alert = await this.alertCtrl.create({
      header: 'Cozinha 🔍',
      message: msg,
      buttons: ['OK'],
    });
    await alert.present();
  }
}
