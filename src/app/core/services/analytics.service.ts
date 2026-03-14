import { Injectable } from '@angular/core';

/**
 * Declaração do tipo gtag para TypeScript
 */
declare global {
  interface Window {
    gtag?: (
      command: 'config' | 'event' | 'set',
      targetId: string,
      config?: any
    ) => void;
  }
}

/**
 * Serviço centralizado para rastreamento de eventos Google Analytics 4
 * 
 * @example
 * this.analytics.trackEvent('click_button', { page: 'home' });
 */
@Injectable({
  providedIn: 'root'
})
export class AnalyticsService {

  /**
   * Verifica se o Google Analytics está disponível
   */
  private isGtagAvailable(): boolean {
    return typeof window !== 'undefined' && typeof window.gtag === 'function';
  }

  /**
   * Dispara evento personalizado no Google Analytics 4
   * 
   * @param eventName Nome do evento (ex: 'click_whatsapp')
   * @param params Parâmetros adicionais do evento
   * 
   * @example
   * trackEvent('click_primary_cta', { page: 'vendara_landing', source: 'hero' });
   */
  trackEvent(eventName: string, params?: Record<string, any>): void {
    if (!this.isGtagAvailable()) {
      console.warn(`[Analytics] gtag não disponível. Evento não rastreado: ${eventName}`);
      return;
    }

    try {
      window.gtag!('event', eventName, params || {});
      
      if (this.isDevelopment()) {
        console.log(`[Analytics] Evento rastreado: ${eventName}`, params);
      }
    } catch (error) {
      console.error(`[Analytics] Erro ao rastrear evento: ${eventName}`, error);
    }
  }

  /**
   * Verifica se está em ambiente de desenvolvimento
   */
  private isDevelopment(): boolean {
    return !window.location.hostname.includes('vendara') && 
           (window.location.hostname === 'localhost' || 
            window.location.hostname.includes('127.0.0.1'));
  }

  /**
   * Rastreia visualização de seção específica
   * 
   * @param sectionName Nome da seção
   * @param additionalParams Parâmetros adicionais
   */
  trackSectionView(sectionName: string, additionalParams?: Record<string, any>): void {
    this.trackEvent('view_section', {
      section_name: sectionName,
      ...additionalParams
    });
  }

  /**
   * Rastreia clique em botão/link
   * 
   * @param buttonName Nome do botão
   * @param destination Destino do clique
   * @param additionalParams Parâmetros adicionais
   */
  trackClick(buttonName: string, destination?: string, additionalParams?: Record<string, any>): void {
    this.trackEvent('click', {
      button_name: buttonName,
      destination: destination,
      ...additionalParams
    });
  }

  /**
   * Rastreia scroll na página
   * 
   * @param percentage Porcentagem de scroll (25, 50, 75, 100)
   * @param additionalParams Parâmetros adicionais
   */
  trackScroll(percentage: number, additionalParams?: Record<string, any>): void {
    this.trackEvent(`scroll_${percentage}`, {
      scroll_depth: percentage,
      ...additionalParams
    });
  }

  /**
   * Rastreia tempo gasto na página
   * 
   * @param seconds Tempo em segundos
   * @param additionalParams Parâmetros adicionais
   */
  trackTimeOnPage(seconds: number, additionalParams?: Record<string, any>): void {
    this.trackEvent(`time_on_page_${seconds}s`, {
      time_seconds: seconds,
      ...additionalParams
    });
  }
}
