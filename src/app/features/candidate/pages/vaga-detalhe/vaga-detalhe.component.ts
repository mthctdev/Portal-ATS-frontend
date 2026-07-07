import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-vaga-detalhe',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container">
      <div class="navigation">
        <a routerLink="/vagas" class="btn-voltar">← Voltar para as Vagas</a>
      </div>

      <div class="vaga-layout">
        <div class="vaga-info-card">
          <span class="badge">Pleno</span>
          <h2>Desenvolvedor Full Stack Java/Angular</h2>
          <p class="meta"><i class="fas fa-building"></i> Tech Solutions | <i class="fas fa-map-marker-alt"></i> Brasília - DF (Híbrido)</p>
          
          <hr class="divisor" />

          <h3>Sobre a Oportunidade</h3>
          <p>Procuramos um profissional apaixonado por tecnologia para atuar na evolução do nosso principal produto ecossistema. Você fará a ponte entre um back-end robusto e interfaces ricas.</p>
          
          <h3>Requisitos Técnicos</h3>
          <ul>
            <li>Experiência sólida com Angular (Versões modernas, Signals, Componentes Standalone);</li>
            <li>Domínio em Java e ecossistema Spring Boot (Spring MVC, Data, Security);</li>
            <li>Conhecimento em bancos de dados relacionais (PostgreSQL/MySQL);</li>
            <li>Noções de boas práticas de arquitetura e APIs RESTful.</li>
          </ul>
        </div>

        <div class="candidatura-card">
          <h3>Candidate-se a esta vaga</h3>
          <p class="subtitle">Insira seus dados e anexe seu currículo em formato PDF para que nossa IA faça a avaliação de compatibilidade.</p>
          
          <form class="form-candidato" (submit)="$event.preventDefault()">
            <div class="form-group">
              <label for="nome">Nome Completo</label>
              <input type="text" id="nome" placeholder="Digite seu nome completo" required />
            </div>

            <div class="form-group">
              <label for="email">E-mail</label>
              <input type="email" id="email" placeholder="seu.email@exemplo.com" required />
            </div>

            <div class="form-group">
              <label for="curriculo">Currículo (Apenas PDF)</label>
              <div class="upload-box">
                <i class="fas fa-file-pdf icon-upload"></i>
                <input type="file" id="curriculo" accept="application/pdf" />
                <p>Clique para selecionar ou arraste o arquivo aqui</p>
              </div>
            </div>

            <button type="button" class="btn-enviar" (click)="simularEnvio()">
              Enviar Candidatura
            </button>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 40px 20px;
      font-family: 'Segoe UI', Roboto, sans-serif;
      background-color: #f8fafc;
      min-height: 100vh;
    }
    .btn-voltar {
      color: #2563eb;
      text-decoration: none;
      font-weight: 500;
      display: inline-block;
      margin-bottom: 24px;
    }
    .btn-voltar:hover {
      text-decoration: underline;
    }
    .vaga-layout {
      display: grid;
      grid-template-columns: 1.5fr 1fr;
      gap: 40px;
      align-items: start;
    }
    @media (max-width: 768px) {
      .vaga-layout { grid-template-columns: 1fr; }
    }
    .vaga-info-card, .candidatura-card {
      background: white;
      padding: 32px;
      border-radius: 12px;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
      border: 1px solid #e2e8f0;
    }
    .badge {
      background-color: #dbeafe;
      color: #1d4ed8;
      padding: 4px 12px;
      border-radius: 9999px;
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
    }
    h2 { color: #0f172a; margin: 12px 0 6px 0; font-size: 2rem; }
    .meta { color: #64748b; margin: 0; font-size: 0.95rem; }
    .divisor { border: 0; border-top: 1px solid #e2e8f0; margin: 24px 0; }
    h3 { color: #1e293b; font-size: 1.3rem; margin-top: 0; }
    p { color: #334155; line-height: 1.6; }
    ul { padding-left: 20px; color: #334155; line-height: 1.8; }

    .subtitle { font-size: 0.9rem; color: #64748b; margin-bottom: 24px; }
    .form-group { margin-bottom: 20px; }
    .form-group label { display: block; font-weight: 500; color: #334155; margin-bottom: 8px; font-size: 0.9rem; }
    .form-group input[type="text"], .form-group input[type="email"] {
      width: 100%; padding: 10px 14px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 0.95rem;
    }
    .upload-box {
      border: 2px dashed #cbd5e1; padding: 24px; border-radius: 8px; text-align: center; background: #f8fafc; cursor: pointer; position: relative;
    }
    .upload-box input[type="file"] {
      position: absolute; top: 0; left: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer;
    }
    .icon-upload { font-size: 2rem; color: #94a3b8; margin-bottom: 8px; display: block; }
    .upload-box p { margin: 0; font-size: 0.85rem; color: #64748b; }
    
    .btn-enviar {
      width: 100%; background: #10b981; color: white; padding: 12px; border: none; border-radius: 6px; font-size: 1rem; font-weight: 600; cursor: pointer; transition: background 0.2s;
    }
    .btn-enviar:hover { background: #059669; }
  `]
})
export class VagaDetalheComponent {
  simularEnvio() {
    alert('Pronto! O esqueleto do Front-end está respondendo. Na quarta-feira faremos esse botão disparar o arquivo PDF direto para o nosso servidor Java!');
  }
}