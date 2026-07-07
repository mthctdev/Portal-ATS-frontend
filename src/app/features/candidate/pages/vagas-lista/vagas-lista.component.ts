import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-vagas-lista',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container">
      <header class="main-header">
        <h1>🎯 Portal de Vagas Inteligente</h1>
        <p>Encontre sua oportunidade ideal e conte com nossa triagem por IA para acelerar sua contratação.</p>
      </header>

      <div class="vagas-grid">
        <div class="vaga-card" *ngFor="let vaga of listaDeVagas">
          <div class="card-body">
            <span class="badge" [ngClass]="vaga.nivel.toLowerCase()">{{ vaga.nivel }}</span>
            <h3>{{ vaga.titulo }}</h3>
            <p class="empresa"><i class="fas fa-building"></i> {{ vaga.empresa }}</p>
            <p class="localizacao"><i class="fas fa-map-marker-alt"></i> {{ vaga.localizacao }}</p>
            <p class="descricao">{{ vaga.descricao }}</p>
          </div>
          <div class="card-footer">
            <a [routerLink]="['/vagas', vaga.id]" class="btn-aplicar">
              Ver Detalhes & Aplicar
            </a>
          </div>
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
    .main-header {
      text-align: center;
      margin-bottom: 50px;
    }
    .main-header h1 {
      color: #0f172a;
      font-size: 2.5rem;
      margin-bottom: 10px;
    }
    .main-header p {
      color: #64748b;
      font-size: 1.1rem;
    }
    .vagas-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 30px;
    }
    .vaga-card {
      background: #ffffff;
      border-radius: 12px;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transition: transform 0.2s;
      border: 1px solid #e2e8f0;
    }
    .vaga-card:hover {
      transform: translateY(-5px);
    }
    .card-body {
      padding: 24px;
    }
    .badge {
      display: inline-block;
      padding: 4px 12px;
      border-radius: 9999px;
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      margin-bottom: 16px;
    }
    .badge.junior { background-color: #dcfce7; color: #15803d; }
    .badge.pleno { background-color: #dbeafe; color: #1d4ed8; }
    .badge.senior { background-color: #fef9c3; color: #a16207; }
    
    .card-body h3 {
      color: #1e293b;
      margin: 0 0 8px 0;
      font-size: 1.3rem;
    }
    .empresa, .localizacao {
      font-size: 0.9rem;
      color: #64748b;
      margin: 4px 0;
    }
    .descricao {
      font-size: 0.95rem;
      color: #334155;
      margin-top: 14px;
      line-height: 1.5;
    }
    .card-footer {
      padding: 16px 24px;
      background: #f8fafc;
      border-top: 1px solid #e2e8f0;
      border-radius: 0 0 12px 12px;
    }
    .btn-aplicar {
      display: block;
      text-align: center;
      background: #2563eb;
      color: white;
      padding: 10px;
      border-radius: 6px;
      text-decoration: none;
      font-weight: 500;
      transition: background 0.2s;
    }
    .btn-aplicar:hover {
      background: #1d4ed8;
    }
  `]
})
export class VagasListaComponent {
  // Dados fictícios para renderizar na tela enquanto o Java não está pronto
  listaDeVagas = [
    {
      id: 1,
      titulo: 'Desenvolvedor Full Stack Java/Angular',
      empresa: 'Tech Solutions',
      localizacao: 'Brasília - DF (Híbrido)',
      nivel: 'Pleno',
      descricao: 'Procuramos profissional para atuar na sustentação e evolução de plataformas de alta performance. Essencial conhecimento em Spring Boot e ecossistema Angular.'
    },
    {
      id: 2,
      titulo: 'Engenheiro de Inteligência Artificial',
      empresa: 'Cognitive AI',
      localizacao: 'Remoto',
      nivel: 'Senior',
      descricao: 'Venha construir nossos motores de NLP e LLMs. Experiência sólida com Python, arquitetura de microserviços, FastAPI e engenharia de dados baseada em texto.'
    },
    {
      id: 3,
      titulo: 'Analista de Infraestrutura e Sistemas',
      empresa: 'CloudCorp',
      localizacao: 'Brasília - DF (Presencial)',
      nivel: 'Junior',
      descricao: 'Atuação na administração de servidores, monitoramento de redes locais, segurança corporativa, automação de deploys e gerenciamento de ferramentas cloud.'
    }
  ];
}