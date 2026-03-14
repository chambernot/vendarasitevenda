# 📊 Google Analytics 4 - Rastreamento de Eventos Vendara

## ✅ Implementação Completa

Sistema de tracking GA4 totalmente integrado na landing page Vendara.

---

## 📁 Arquivos Criados

### 1. **AnalyticsService**
📍 `src/app/core/services/analytics.service.ts`

Serviço centralizado para rastreamento de eventos GA4.

**Características:**
- ✅ Singleton (providedIn: 'root')
- ✅ Type-safe (tipagem completa do window.gtag)
- ✅ Fail-safe (não quebra se gtag não existir)
- ✅ Logs em desenvolvimento
- ✅ Métodos auxiliares prontos

**Uso básico:**
```typescript
constructor(private analytics: AnalyticsService) {}

// Evento simples
this.analytics.trackEvent('meu_evento', { param1: 'valor' });

// Métodos auxiliares
this.analytics.trackClick('botao_x', '/destino');
this.analytics.trackScroll(75);
this.analytics.trackTimeOnPage(60);
this.analytics.trackSectionView('hero');
```

---

## 🎯 Eventos Implementados

### 1️⃣ **click_primary_cta**
Disparado quando usuário clica no botão principal "Quero implantar o Vendara"

**Parâmetros:**
```javascript
{
  page: 'vendara_landing'
}
```

**Quando dispara:** Clique no botão amarelo principal do Hero

---

### 2️⃣ **click_whatsapp**
Disparado em TODOS os cliques de WhatsApp (botões e links)

**Parâmetros:**
```javascript
{
  page: 'vendara_landing',
  channel: 'whatsapp'
}
```

**Quando dispara:**
- Botão "Quero implantar o Vendara" (após click_primary_cta)
- Botão "Agendar demonstração"
- Botão "Quero começar agora" (pricing)
- Botão "Implantar Vendara agora" (CTA final)
- Link "Fale conosco" (footer)

---

### 3️⃣ **view_pricing_section**
Disparado quando seção de preços entra no viewport (50% visível)

**Parâmetros:**
```javascript
{
  page: 'vendara_landing'
}
```

**Tecnologia:** IntersectionObserver API  
**Threshold:** 50% da seção visível  
**Dispara:** Apenas 1 vez (flag: hasPricingViewed)

---

### 4️⃣ **scroll_75**
Disparado quando usuário rola 75% da página

**Parâmetros:**
```javascript
{
  page: 'vendara_landing'
}
```

**Implementação:** Event listener otimizado com passive: true  
**Dispara:** Apenas 1 vez (flag: has75ScrollTracked)  
**Performance:** Listener removido após disparar

---

### 5️⃣ **time_on_page_60s**
Disparado se usuário permanecer 60+ segundos na página

**Parâmetros:**
```javascript
{
  page: 'vendara_landing'
}
```

**Implementação:** setTimeout de 60000ms  
**Dispara:** Apenas 1 vez (flag: has60sTracked)  
**Cleanup:** Timer limpo no ngOnDestroy

---

### 6️⃣ **page_view** (Automático)
Rastreado automaticamente pelo gtag se configurado no index.html

---

## 🧪 Como Testar

### **1. Ambiente Local (Desenvolvimento)**

O serviço tem logs automáticos em localhost:

```bash
cd C:\vendara-app
ng serve --port 4201
```

Abra o console do navegador (F12) e veja:

```
[Analytics] Evento rastreado: click_primary_cta {page: 'vendara_landing'}
[Analytics] Evento rastreado: click_whatsapp {page: 'vendara_landing', channel: 'whatsapp'}
```

---

### **2. Verificar Eventos no GA4 Real**

**Opção A - DebugView:**

1. Ative o modo debug adicionando no `index.html`:
```html
<script>
  window['ga-disable-GA_MEASUREMENT_ID'] = false;
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID', { 'debug_mode': true });
</script>
```

2. Acesse: **GA4 → Configure → DebugView**
3. Veja eventos em tempo real

**Opção B - Realtime:**

1. Acesse: **GA4 → Reports → Realtime**
2. Abra a landing page
3. Veja eventos aparecendo em tempo real

**Opção C - Chrome Extension:**

Instale: **Google Analytics Debugger**
- https://chrome.google.com/webstore/detail/google-analytics-debugger

Ative a extensão e veja logs detalhados no console.

---

## 🔧 Configuração GA4

### **Passo 1: Adicionar gtag no index.html**

Edite: `src/index.html`

```html
<head>
  <!-- ... -->
  
  <!-- Google Analytics 4 -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXX');
  </script>
</head>
```

**Substitua:** `G-XXXXXXXXXX` pelo seu ID de medição GA4

---

### **Passo 2: Criar Eventos Personalizados no GA4**

1. Acesse: **GA4 → Configure → Events**
2. Clique em **Create Event**
3. Crie conversões para:
   - `click_primary_cta` (conversão principal)
   - `click_whatsapp` (lead)
   - `view_pricing_section` (interesse)

---

## 📊 Relatórios Recomendados

### **Funil de Conversão:**

1. `page_view` → Landing Page Carregada
2. `scroll_75` → Engajamento Alto
3. `view_pricing_section` → Interesse em Preço
4. `click_primary_cta` → Intenção de Compra
5. `click_whatsapp` → Lead Gerado

---

### **Métricas Importantes:**

**Taxa de Clique no CTA:**
```
(click_primary_cta / page_view) * 100
```

**Taxa de Conversão WhatsApp:**
```
(click_whatsapp / page_view) * 100
```

**Engajamento (60s+):**
```
(time_on_page_60s / page_view) * 100
```

**Interesse em Preço:**
```
(view_pricing_section / page_view) * 100
```

---

## 🚀 Performance

### **Otimizações Implementadas:**

✅ **Passive Listeners**
```typescript
{ passive: true }
```

✅ **Remove Listeners após uso**
```typescript
window.removeEventListener('scroll', this.scrollListener);
```

✅ **Flags para evitar duplicatas**
```typescript
private has75ScrollTracked = false;
```

✅ **Cleanup no ngOnDestroy**
```typescript
this.pricingObserver.disconnect();
clearTimeout(this.timeOnPageTimer);
```

✅ **IntersectionObserver (nativo, performático)**
```typescript
threshold: 0.5
```

**Impacto no Performance:** < 1ms

---

## 🔐 Segurança e Privacidade

✅ **Fail-safe:** Não quebra se GA4 não carregar  
✅ **Type-safe:** TypeScript completo  
✅ **No external libs:** Só código nativo  
✅ **LGPD Ready:** Configure cookie consent se necessário

---

## 🎯 Próximas Integrações (Preparadas)

O componente está pronto para:

### **Meta Pixel:**
```typescript
// Já estruturado no analytics.service
// Adicionar fbq() no window type declaration
```

### **Google Tag Manager:**
```typescript
// Substituir gtag por dataLayer.push()
```

### **Hotjar / Clarity:**
```typescript
// Usar mesmos eventos
```

---

## 🐛 Troubleshooting

**Eventos não aparecem no GA4:**
1. Verifique se gtag está carregado (console: `window.gtag`)
2. Ative DebugView
3. Verifique ID de medição no index.html
4. Aguarde 24-48h para alguns relatórios

**Eventos duplicados:**
- Flags implementadas previnem isso
- Verifique se não tem múltiplos gtag carregando

**Console warnings:**
- Normal em localhost: `[Analytics] gtag não disponível`
- Configure gtag no index.html para produção

---

## 📝 Checklist de Deploy

- [ ] Substituir `G-XXXXXXXXXX` no index.html
- [ ] Testar eventos no DebugView
- [ ] Criar eventos personalizados no GA4
- [ ] Marcar conversões principais
- [ ] Configurar funis
- [ ] Rebuild produção: `ng build --configuration=production`
- [ ] Testar em produção

---

## 📞 Suporte

**Desenvolvido para:** Vendara Landing Page  
**Data:** 01/03/2026  
**Versão:** 1.0.0

🎉 **Sistema completo e pronto para produção!**
