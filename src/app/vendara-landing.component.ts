import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnalyticsService } from './core/services/analytics.service';

@Component({
  selector: 'app-vendara-landing',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- HERO SECTION -->
    <section class="bg-gradient-to-br from-slate-50 to-amber-50 py-20 lg:py-28">
      <div class="container max-w-7xl mx-auto px-6">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <!-- Texto -->
          <div class="space-y-6">
            <h1 class="text-4xl lg:text-5xl xl:text-6xl font-bold text-slate-900 leading-tight">
              Organize suas joias e venda mais pelo WhatsApp com um 
              <span class="text-amber-600">CRM inteligente</span>
            </h1>
            <p class="text-lg lg:text-xl text-slate-600 leading-relaxed">
              Pare de perder vendas por desorganização. O Vendara é o CRM feito sob medida 
              para vendedores de joias que querem profissionalizar suas vendas e crescer de forma escalável.
            </p>
            <div class="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                (click)="onPrimaryClick()"
                class="bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-lg px-8 py-4 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                Quero implantar o Vendara
              </button>
              <button 
                (click)="openWhatsApp()"
                class="border-2 border-amber-600 text-amber-600 hover:bg-amber-50 font-semibold rounded-lg px-8 py-4 transition-all duration-300">
                Agendar demonstração
              </button>
            </div>
          </div>
          <!-- Imagem -->
          <div class="relative">
            <div class="bg-gradient-to-br from-amber-100 to-amber-200 rounded-2xl p-8 shadow-2xl transform lg:rotate-2 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://placehold.co/600x400/f59e0b/ffffff?text=Vendara+CRM" 
                alt="Vendara CRM Interface"
                class="rounded-xl shadow-lg w-full h-auto">
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- DEMONSTRAÇÃO DO SISTEMA -->
<section class="py-16 lg:py-20 bg-white">
  <div class="container max-w-5xl mx-auto px-6 text-center">

    <h2 class="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
      Veja o Vendara funcionando na prática
    </h2>

    <p class="text-lg text-slate-600 mb-10">
      Assista uma demonstração rápida mostrando como organizar clientes, produtos e vendas em poucos minutos.
    </p>

    <div class="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200">
      <video 
        class="w-full h-auto"
        controls
        preload="metadata"
        poster="https://placehold.co/1200x700/f59e0b/ffffff?text=Veja+como+funciona+o+Vendara">
        
        <source src="assets/videos/VozExplicacaoVendara3_1080p.mp4" type="video/mp4">
        Seu navegador não suporta vídeo.
      </video>
    </div>

    <div class="mt-8">
      <button 
        (click)="openWhatsApp()"
        class="bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-lg px-8 py-4 transition-all duration-300 shadow-lg hover:shadow-xl">
        Quero testar o Vendara
      </button>
    </div>

  </div>
</section>

    <!-- SEÇÃO DOR -->
    <section class="py-16 lg:py-24 bg-white">
      <div class="container max-w-7xl mx-auto px-6">
        <div class="text-center mb-12">
          <h2 class="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
            Reconhece esses desafios no seu dia a dia?
          </h2>
          <p class="text-lg text-slate-600">
            Você não está sozinho. Veja os problemas mais comuns entre vendedores de joias:
          </p>
        </div>
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div class="bg-slate-50 border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300">
            <div class="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
              <svg class="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-slate-900 mb-2">Anota vendas em caderno?</h3>
            <p class="text-slate-600 text-sm">Perde informações importantes e não consegue acompanhar seu histórico de vendas.</p>
          </div>

          <div class="bg-slate-50 border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300">
            <div class="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
              <svg class="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-slate-900 mb-2">Não sabe o que tem em estoque?</h3>
            <p class="text-slate-600 text-sm">Perde vendas por não saber o que está disponível ou vende produtos que já foram vendidos.</p>
          </div>

          <div class="bg-slate-50 border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300">
            <div class="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4">
              <svg class="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-slate-900 mb-2">Esquece de responder clientes?</h3>
            <p class="text-slate-600 text-sm">Deixa mensagens sem resposta e perde oportunidades de venda por falta de organização.</p>
          </div>

          <div class="bg-slate-50 border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300">
            <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-slate-900 mb-2">Perde tempo organizando fotos?</h3>
            <p class="text-slate-600 text-sm">Gasta horas procurando fotos de produtos no celular ou em pastas desorganizadas.</p>
          </div>

          <div class="bg-slate-50 border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300 md:col-span-2 lg:col-span-1">
            <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-slate-900 mb-2">Usa WhatsApp pessoal desorganizado?</h3>
            <p class="text-slate-600 text-sm">Mistura conversas pessoais com vendas e dá uma imagem pouco profissional.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- SEÇÃO SOLUÇÃO -->
    <section class="py-16 lg:py-24 bg-gradient-to-br from-slate-50 to-white">
      <div class="container max-w-7xl mx-auto px-6">
        <div class="text-center mb-12">
          <h2 class="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
            A solução completa para seus desafios
          </h2>
          <p class="text-lg text-slate-600 max-w-2xl mx-auto">
            O Vendara centraliza tudo que você precisa em uma plataforma simples e intuitiva
          </p>
        </div>
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div class="bg-white border border-amber-100 rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:border-amber-300">
            <div class="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
              <svg class="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-slate-900 mb-2 text-lg">Catálogo com fotos</h3>
            <p class="text-slate-600">Organize todas as suas joias com fotos profissionais e informações detalhadas em um só lugar.</p>
          </div>

          <div class="bg-white border border-amber-100 rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:border-amber-300">
            <div class="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
              <svg class="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-slate-900 mb-2 text-lg">Controle automático de estoque</h3>
            <p class="text-slate-600">Saiba exatamente o que está disponível, vendido ou reservado em tempo real.</p>
          </div>

          <div class="bg-white border border-amber-100 rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:border-amber-300">
            <div class="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
              <svg class="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-slate-900 mb-2 text-lg">Registro simples de vendas</h3>
            <p class="text-slate-600">Registre vendas em segundos e acompanhe seu faturamento com relatórios automáticos.</p>
          </div>

          <div class="bg-white border border-amber-100 rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:border-amber-300">
            <div class="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
              <svg class="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-slate-900 mb-2 text-lg">Histórico de clientes</h3>
            <p class="text-slate-600">Veja todo o histórico de interações, compras e preferências de cada cliente.</p>
          </div>

          <div class="bg-white border border-amber-100 rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:border-amber-300">
            <div class="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
              <svg class="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-slate-900 mb-2 text-lg">Follow-ups automáticos</h3>
            <p class="text-slate-600">Nunca mais esqueça de acompanhar um cliente. Receba lembretes inteligentes de follow-up.</p>
          </div>

          <div class="bg-white border border-amber-100 rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:border-amber-300">
            <div class="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
              <svg class="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-slate-900 mb-2 text-lg">WhatsApp oficial integrado</h3>
            <p class="text-slate-600">Conecte sua conta Business e profissionalize seu atendimento de forma integrada.</p>
          </div>

          <div class="bg-gradient-to-br from-amber-50 to-amber-100 border-2 border-amber-400 rounded-xl p-6 hover:shadow-xl transition-all duration-300 md:col-span-2 lg:col-span-3">
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 bg-amber-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
              <div>
                <h3 class="font-semibold text-slate-900 mb-2 text-lg">Score inteligente de clientes</h3>
                <p class="text-slate-700">A inteligência artificial classifica seus clientes automaticamente, identificando os mais engajados e com maior potencial de compra.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SEÇÃO IA (Diferencial) -->
    <section class="py-16 lg:py-24 bg-gradient-to-br from-slate-800 to-slate-900 text-white">
      <div class="container max-w-7xl mx-auto px-6">
        <div class="max-w-4xl mx-auto text-center mb-12">
          <div class="inline-block bg-amber-600 text-white text-sm font-semibold px-4 py-2 rounded-full mb-4">
            🤖 Inteligência Artificial
          </div>
          <h2 class="text-3xl lg:text-4xl font-bold mb-6">
            Inteligência que trabalha por você
          </h2>
          <p class="text-lg text-slate-300 leading-relaxed">
            Enquanto você foca nas vendas, nossa IA cuida da organização e priorização do seu relacionamento com os clientes
          </p>
        </div>
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          <div class="bg-slate-700/50 backdrop-blur rounded-xl p-6 border border-slate-600 hover:border-amber-500 transition-all duration-300">
            <div class="text-amber-400 font-bold text-3xl mb-2">01</div>
            <h3 class="font-semibold mb-2">Identifica NEEDS_REPLY</h3>
            <p class="text-slate-300 text-sm">Detecta automaticamente clientes que precisam de resposta urgente para não perder vendas.</p>
          </div>

          <div class="bg-slate-700/50 backdrop-blur rounded-xl p-6 border border-slate-600 hover:border-amber-500 transition-all duration-300">
            <div class="text-amber-400 font-bold text-3xl mb-2">02</div>
            <h3 class="font-semibold mb-2">Detecta NO_RESPONSE_48H</h3>
            <p class="text-slate-300 text-sm">Alerta quando um cliente fica sem resposta por 48h, evitando que oportunidades esfriem.</p>
          </div>

          <div class="bg-slate-700/50 backdrop-blur rounded-xl p-6 border border-slate-600 hover:border-amber-500 transition-all duration-300">
            <div class="text-amber-400 font-bold text-3xl mb-2">03</div>
            <h3 class="font-semibold mb-2">Atualiza score automaticamente</h3>
            <p class="text-slate-300 text-sm">Calcula e atualiza o score de cada cliente baseado em engajamento e histórico de compras.</p>
          </div>

          <div class="bg-slate-700/50 backdrop-blur rounded-xl p-6 border border-slate-600 hover:border-amber-500 transition-all duration-300">
            <div class="text-amber-400 font-bold text-3xl mb-2">04</div>
            <h3 class="font-semibold mb-2">Organiza relacionamento</h3>
            <p class="text-slate-300 text-sm">Prioriza automaticamente sua lista de clientes para você focar no que realmente importa.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- SEÇÃO PREÇOS -->
    <section id="pricing-section" class="py-16 lg:py-24 bg-white">
      <div class="container max-w-7xl mx-auto px-6">
        <div class="text-center mb-12">
          <h2 class="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
            Investimento transparente
          </h2>
          <p class="text-lg text-slate-600">
            Preço justo para quem quer profissionalizar de verdade
          </p>
        </div>
        <div class="max-w-lg mx-auto">
          <div class="bg-gradient-to-br from-amber-50 to-white border-2 border-amber-400 rounded-2xl p-8 shadow-2xl transform hover:scale-105 transition-transform duration-300">
            <div class="text-center mb-6">
              <div class="inline-block bg-amber-600 text-white text-sm font-semibold px-4 py-2 rounded-full mb-4">
                ⭐ Mais Popular
              </div>
              <h3 class="text-2xl font-bold text-slate-900 mb-2">Implantação Completa</h3>
              <p class="text-slate-600">Tudo pronto para você começar a vender</p>
            </div>

            <div class="space-y-4 mb-6">
              <div class="flex items-start gap-3">
                <svg class="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span class="text-slate-700">Montagem completa do ambiente</span>
              </div>
              <div class="flex items-start gap-3">
                <svg class="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span class="text-slate-700">Cadastro de até 50 produtos com fotos</span>
              </div>
              <div class="flex items-start gap-3">
                <svg class="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span class="text-slate-700">Cadastro de até 50 clientes</span>
              </div>
              <div class="flex items-start gap-3">
                <svg class="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span class="text-slate-700">Configuração WhatsApp Business oficial</span>
              </div>
              <div class="flex items-start gap-3">
                <svg class="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span class="text-slate-700">Treinamento completo da plataforma</span>
              </div>
            </div>

            <div class="border-t border-amber-200 pt-6 mb-6">
              <div class="text-center mb-4">
                <div class="text-slate-600 text-sm mb-2">Implantação única</div>
                <div class="text-5xl font-bold text-slate-900">
                  R$ 397
                </div>
              </div>
              <div class="bg-amber-100 rounded-lg p-4 text-center">
                <div class="text-slate-600 text-sm mb-1">Mensalidade</div>
                <div class="text-3xl font-bold text-amber-600">
                  R$ 147<span class="text-lg font-normal text-slate-600">/mês</span>
                </div>
              </div>
            </div>

            <button 
              (click)="openWhatsApp()"
              class="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-lg px-8 py-4 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
              Quero começar agora
            </button>

            <p class="text-center text-slate-500 text-sm mt-4">
              🔒 Sem contrato de fidelidade
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- SEÇÃO CTA FINAL -->
    <section class="py-16 lg:py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-amber-900">
      <div class="container max-w-7xl mx-auto px-6 text-center">
        <h2 class="text-3xl lg:text-5xl font-bold text-white mb-6">
          Profissionalize suas vendas hoje.
        </h2>
        <p class="text-lg lg:text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
          Junte-se aos vendedores de joias que já estão vendendo mais com organização e inteligência artificial.
        </p>
        <button 
          (click)="openWhatsApp()"
          class="bg-amber-600 hover:bg-amber-700 text-white font-bold text-lg rounded-lg px-12 py-5 transition-all duration-300 shadow-2xl hover:shadow-amber-500/50 transform hover:-translate-y-1 inline-block">
          Implantar Vendara agora
        </button>
        <div class="flex items-center justify-center gap-6 mt-8 text-slate-300 text-sm">
          <div class="flex items-center gap-2">
            <svg class="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path>
            </svg>
            <span>Setup em 24h</span>
          </div>
          <div class="flex items-center gap-2">
            <svg class="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path>
            </svg>
            <span>Suporte dedicado</span>
          </div>
          <div class="flex items-center gap-2">
            <svg class="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path>
            </svg>
            <span>Garantia 7 dias</span>
          </div>
        </div>
      </div>
    </section>

    <!-- FOOTER -->
    <footer class="bg-slate-900 border-t border-slate-800 py-12">
      <div class="container max-w-7xl mx-auto px-6">
        <div class="flex flex-col md:flex-row justify-between items-center gap-6">
          <div class="text-center md:text-left">
            <h3 class="text-2xl font-bold text-amber-500 mb-2">Vendara</h3>
            <p class="text-slate-400 text-sm max-w-md">
              O CRM inteligente feito sob medida para vendedores de joias que querem vender mais com organização e profissionalismo.
            </p>
          </div>
          <div class="text-center md:text-right">
            <button 
              (click)="openWhatsApp()"
              class="text-slate-400 hover:text-amber-400 transition-colors duration-300 mb-4 block">
              📱 Fale conosco
            </button>
            <p class="text-slate-500 text-sm">
              © {{ currentYear }} Vendara. Todos os direitos reservados.
            </p>
          </div>
        </div>

        <!-- Preparado para integrações futuras -->
        <div class="hidden" id="analytics-placeholder">
          <!-- Google Analytics 4 - GA4 -->
          <!-- <script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script> -->
          
          <!-- Meta Pixel -->
          <!-- <script>
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', 'YOUR_PIXEL_ID');
            fbq('track', 'PageView');
          </script> -->
        </div>
      </div>
    </footer>
  `,
  styles: []
})
export class VendaraLandingComponent implements OnInit, OnDestroy {
  currentYear: number = new Date().getFullYear();

  // Flags de controle para evitar eventos duplicados
  private has75ScrollTracked = false;
  private has60sTracked = false;
  private hasPricingViewed = false;

  // IntersectionObserver e Timer
  private pricingObserver?: IntersectionObserver;
  private timeOnPageTimer?: number;
  private scrollListener?: () => void;

  constructor(private analytics: AnalyticsService) {}

  ngOnInit(): void {
    this.setupPricingObserver();
    this.setupScrollTracking();
    this.setupTimeTracking();
  }

  ngOnDestroy(): void {
    // Limpar recursos para evitar memory leaks
    if (this.pricingObserver) {
      this.pricingObserver.disconnect();
    }

    if (this.timeOnPageTimer) {
      clearTimeout(this.timeOnPageTimer);
    }

    if (this.scrollListener) {
      window.removeEventListener('scroll', this.scrollListener);
    }
  }

  /**
   * Rastreia clique no botão primário (CTA principal)
   */
  onPrimaryClick(): void {
    this.analytics.trackEvent('click_primary_cta', {
      page: 'vendara_landing'
    });
    this.openWhatsApp();
  }

  /**
   * Abre WhatsApp e rastreia o evento
   */
  openWhatsApp(): void {
    this.analytics.trackEvent('click_whatsapp', {
      page: 'vendara_landing',
      channel: 'whatsapp'
    });

    const phoneNumber = '5511971247423';
    const message = encodeURIComponent('Tenho interesse no Vendara');
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    
    window.open(whatsappUrl, '_blank');
  }

  /**
   * Configura IntersectionObserver para rastrear visualização da seção de preços
   */
  private setupPricingObserver(): void {
    if (typeof window === 'undefined') return;

    const options: IntersectionObserverInit = {
      root: null,
      rootMargin: '0px',
      threshold: 0.5 // 50% da seção visível
    };

    this.pricingObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !this.hasPricingViewed) {
          this.trackPricingView();
          this.hasPricingViewed = true;
        }
      });
    }, options);

    // Aguardar DOM estar pronto
    setTimeout(() => {
      const pricingSection = document.getElementById('pricing-section');
      if (pricingSection) {
        this.pricingObserver!.observe(pricingSection);
      }
    }, 100);
  }

  /**
   * Rastreia visualização da seção de preços
   */
  private trackPricingView(): void {
    this.analytics.trackEvent('view_pricing_section', {
      page: 'vendara_landing'
    });
  }

  /**
   * Configura rastreamento de scroll (75% da página)
   */
  private setupScrollTracking(): void {
    if (typeof window === 'undefined') return;

    this.scrollListener = () => {
      if (this.has75ScrollTracked) return;

      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = document.documentElement.clientHeight;
      const scrollPercentage = (scrollTop / (scrollHeight - clientHeight)) * 100;

      if (scrollPercentage >= 75) {
        this.analytics.trackEvent('scroll_75', {
          page: 'vendara_landing'
        });
        this.has75ScrollTracked = true;
        
        // Remover listener após disparar
        if (this.scrollListener) {
          window.removeEventListener('scroll', this.scrollListener);
        }
      }
    };

    window.addEventListener('scroll', this.scrollListener, { passive: true });
  }

  /**
   * Configura timer para rastrear tempo de permanência (60 segundos)
   */
  private setupTimeTracking(): void {
    if (typeof window === 'undefined') return;

    this.timeOnPageTimer = window.setTimeout(() => {
      if (!this.has60sTracked) {
        this.analytics.trackEvent('time_on_page_60s', {
          page: 'vendara_landing'
        });
        this.has60sTracked = true;
      }
    }, 60000); // 60 segundos
  }
}
