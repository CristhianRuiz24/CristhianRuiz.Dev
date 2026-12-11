# Arquitectura viva — CrisDev (`cristhianruiz.dev`)

Diagrama estructural del ecosistema en producción (Cloudflare Pages + Serverless Edge Functions + Resend API + WhatsApp Direct + Pipeline DRY & Testing).

```mermaid
graph TD
    Client[Prospecto / Especialista de Salud] -->|HTTPS / TLS 1.3| Edge[Cloudflare Global Edge Network]
    
    subgraph Pipeline de Desarrollo & Calidad Local
        Partials[partials/: header, header-privacy, footer] -->|scripts/sync-partials.js| StaticHost[Frontend Estático: index.html, aviso-de-privacidad.html, comparativa-doctoralia.html & 404.html]
        ValidationUtils[js/validation-utils.js] -->|Funciones puras de validación| FormHandler[js/form-handler.js]
        SavingsModule[js/modules/savings-calculator.js] -->|Cálculo reactivo de ROI y ahorro| SavingsUI[Sección: #savings-calculator]
        ValidationUtils -->|Unit Tests| NodeTest[node:test & node:assert Suite: 56 tests]
        SavingsModule -->|Math & ROI Unit Tests| NodeTest
        StaticHost -->|Link Integrity, Asset Ownership & Module Tests| NodeTest
        CSSFiles[css/: Design Tokens] -->|Token Consistency Tests| NodeTest
        IndexNowPing[scripts/ping-indexnow.js] -->|IndexNow API Ping| SearchEngines[Bing, Copilot & Perplexity IndexNow]
    end

    subgraph Cloudflare Pages en Producción
        Edge -->|WAF & Security Headers| StaticHost
        Edge -->|POST /api/contact| EdgeFunction[Pages Function: functions/api/contact.js]
    end

    subgraph Módulos Principales de UI
        StaticHost --> Hero[Hero: Alta Conversión, 2 Col con Mockup Interactivo de Agenda y PsicoLau + Badges NOM-004]
        StaticHost --> CaseStudy[Sección 02: Caso PsicoLau & Ficha Clínica]
        StaticHost --> ClinicalSuite[Sección 03: Mockup Interactivo Suite Clínica]
        StaticHost --> PricingSec[Sección 05: Tríada de 3 Paquetes Transparentes con Acordeón]
        StaticHost --> SavingsSec[Sección 05.1: Calculadora de Ahorro y ROI con Estado Consultivo & 3 Opciones]
        StaticHost --> ComparisonSec[Sección 06: Matriz Comparativa Soberanía de Datos vs Directorios]
        StaticHost --> PrivacyPage[Aviso de Privacidad: /aviso-de-privacidad]
        StaticHost --> DoctoraliaPage[Comparativa Doctoralia: /comparativa-doctoralia]
        StaticHost --> NotFoundPage[Página de Error: /404 noindex]
    end

    subgraph Canales de Conversión
        StaticHost -->|Click Directo con Payload Calculado & FAB Móvil| WhatsApp[WhatsApp API: wa.me/528130938884]
        EdgeFunction -->|REST API Payload| ResendAPI[Resend Transactional Email API]
    end

    subgraph Entrega & Notificación
        ResendAPI -->|Sender: notificaciones@cristhianruiz.dev| Inbox[Bandeja Oficial: cristhian.ruiz.c@hotmail.com]
        WhatsApp -->|Chat Directo 1:1| Mobile[Cristhian Ruiz - Software & Web Engineering]
    end
```

## Decisiones técnicas relevantes

- **Frontend Estático Puro (HTML5/CSS3/JS ES6+):** Cero overhead de frameworks pesados para garantizar First Contentful Paint < 0.8s en Cloudflare Pages *(31-Ago-2026)*.
- **Serverless Edge Function (`/api/contact`):** Eliminación de servidores Node.js dedicados en vivo para la landing pública, aprovechando Cloudflare Pages Functions sin costo *(31-Ago-2026)*.
- **Resend API con Dominio Propio Verificado:** Envío transaccional desde `notificaciones@cristhianruiz.dev` con `reply_to` automático al prospecto *(31-Ago-2026)*.
- **Seguridad Perimetral (`_headers`):** HSTS a 1 año, protección anti-clickjacking `X-Frame-Options: DENY`, `nosniff` y aislamiento COOP/CORP *(31-Ago-2026)*.
- **SEO Técnico & Schema.org JSON-LD:** Implementación de datos estructurados de tipo `ProfessionalService`, `robots.txt` y `sitemap.xml` para indexación óptima en Google *(31-Ago-2026)*.
- **Página Dedicada de Aviso de Privacidad (`aviso-de-privacidad.html`):** Delimitación de responsabilidades sobre datos de pacientes de terceros bajo estética clara y nota de transparencia legal *(04-Sep-2026)*.
- **Módulo de Precios Transparentes (`css/components/pricing.css`):** Desglose claro de paquetes ($4,800 y $5,900 MXN), esquema 50/50, dominio al costo Cloudflare y tiempo de entrega de 48-72h a 3-5 días *(04-Sep-2026)*.
- **Mockup Interactivo Suite SaaS Clínico:** Pestañas interactivas en JS Vanilla para demostración funcional (Agenda, Expedientes, Cobranza, Contable) con 100% iconografía vectorial SVG y cero emojis de sistema *(04-Sep-2026)*.
- **Modularización DRY de Componentes Compartidos (`partials/` & `scripts/sync-partials.js`):** Header y Footer abstraídos como componentes individuales inyectados automáticamente mediante marcadores HTML delimitados, eliminando duplicación de código sin añadir dependencias ni bundlers *(08-Sep-2026)*.
- **Zero-Dependency Testing con Node.js Nativo (`tests/`):** Suite de 56 pruebas automatizadas con `node:test` y `node:assert` para validación de formularios/XSS, integridad de hipervínculos/rutas limpias, paridad FAQ JSON-LD/DOM 1:1, consistencia de tokens CSS, calculadora matemática/ROI para 3 paquetes y metadatos SEO/GEO/AEO *(02-Dic-2026)*.
- **Git Governance Estricto:** Políticas formales de control de versiones que impiden commits automáticos de IA sin aprobación explícita previa del usuario *(08-Sep-2026)*.
- **Blindaje Serverless & Anti-Spam Zero-Dependency (`functions/api/contact.js`):** Restricción estricta de CORS a orígenes propios, trampa Honeypot invisible para descarte silencioso de bots sin requerir CAPTCHAs pesados, validación backend redundante y enmascaramiento de trazas de excepción interna *(23-Sep-2026)*.
- **Modularización CSS de Privacidad y Purgado de Assets:** Extracción de estilos a `css/components/privacy.css`, eliminación de `@import` bloqueante de Google Fonts y purgado de 7 imágenes huérfanas (~580 KB) *(23-Sep-2026)*.
- **Generative Engine Optimization (GEO) & Estándar `/llms.txt`:** Implementación del estándar emergente `/llms.txt` en la raíz para proporcionar contexto estructurado, precios y capacidades a modelos de lenguaje (ChatGPT, Claude, Perplexity y Gemini) *(24-Sep-2026)*.
- **Schema.org `@graph` Unificado (`FAQPage` + `ProfessionalService` + `Person`):** Estructura JSON-LD interconectada para habilitar Rich Snippets (acordeones de FAQ) en Google Search y facilitar citas directas en motores de búsqueda de IA *(24-Sep-2026)*.
- **Políticas de Indexación para Agentes de IA (`robots.txt`):** Bienvenida explícita a rastreadores de IA (`GPTBot`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`) sin restricciones y vinculación de sitemap canónico *(24-Sep-2026)*.
- **Hero Asimétrico de 2 Columnas con Mockup Clínico Interactivo y Botón FAB Móvil:** Hero con ventana de interfaz activa (Agenda semanal y caso PsicoLau) en desktop y botón flotante de WhatsApp (`.fab-whatsapp`) exclusivo en vista móvil *(28-Sep-2026)*.
- **Suite de Conversión & Calculadora Interactiva de Ahorro y ROI (`js/modules/savings-calculator.js`):** Módulo de cálculo puro y amortización real a 3 años, estado consultivo protector para evitar promesas de ROI imposibles, y selector interactivo de intención en contacto (Preguntas Rápidas vs Demostración Consultiva en Pantalla Compartida) *(28-Sep-2026)*.
- **Soberanía de Datos vs Software Clínico Gestionado:** Delimitación formal de propiedad de activos: el sitio web, dominio y expedientes clínicos (NOM-004-SSA3) son 100% propiedad del cliente y exportables, mientras que el panel opera como software gestionado en la nube con mantenimiento y seguridad continuos *(28-Sep-2026)*.
- **Confianza Operativa y Deslinde de Infraestructura en la Nube (Feature 023):** Respaldos periódicos en la nube con entrega sin trabas de expedientes/pacientes en formato estándar (CSV / hoja de cálculo) a solicitud. Deslinde explícito entre la web pública en Cloudflare Pages ($0/mes) y el panel clínico en servidores dedicados en la nube con soporte 1 a 1 ($499/mes). Purga preventiva de compromisos fiscales prematuros (CFDI) *(28-Sep-2026)*.
- **Tríada Comercial y Despliegue de 3 Paquetes (Feature 024):** Introducción de oferta de 3 niveles: Paquete 01 (Solo Web, $4,800), Paquete 02 (Solo Plataforma Clínica, $1,900 setup + $499/mes) y Paquete 03 (Web + Plataforma, $5,900 setup + $499/mes), sincronizados con la calculadora de ROI, catálogo Schema.org y `/llms.txt` *(04-Oct-2026)*.
- **Asset Cache-Busting a Nivel de Edge (`v=11.0`):** Inyección de versiones query string `?v=11.0` en todos los archivos CSS y JS y salvaguarda `min-width: 0;` en tarjetas de precios para forzar la invalidación inmediata de caché de navegador y CDN tras despliegues en Cloudflare Pages *(02-Dic-2026)*.
- **Remediación Integral SEO, GEO, AEO, AIO y SXO (Feature 025):** Página `404.html` (`noindex, nofollow`) contra Soft-404, archivo `_redirects` + regla Cloudflare `301 www → apex`, rutas limpias sin `.html`, cuarteto GEO + `GeoCoordinates`, paridad `FAQPage` 1:1 (`16/16` en home y `7/7` en comparativa), creación de `/llms-full.txt`, botón flotante único `.fab-whatsapp` (`#128C7E`) y cumplimiento de contraste WCAG 2.1 AA en claro y oscuro *(02-Dic-2026)*.
- **Catálogo Puente, IVA, Alcance y Comparador (Feature 026):** Precios netos + IVA (`01 $5,900 / 02 $2,900 + $599 / 03 $7,900 + $699`; gross `$6,844 / $3,364 + $694.84 / $9,164 + $810.84`; 3 años con IVA `$6,844 / $24,209.20 / $33,489.20`); `js/config/pricing.js` con `TAX_RATE` y helpers gross; alcance explícito (8 páginas, 2 rondas, 2 h/mes, 500 MB, 1 admin, CFDI del servicio); calculadora con presets gross y estado negativo; comparativa Doctoralia PRO con lista regular + IVA, metodología/fuentes y trademark disclaimer; paridad en landing, comparativa, Schema.org (`valueAddedTaxIncluded: false`), `llms.txt` y `llms-full.txt` *(10-Dic-2026)*.
- **Precios Finales sin IVA y Hosting VPS (Feature 027):** CrisDev no cobra IVA ni emite CFDI (no dado de alta ante el SAT): se retiraron “+ IVA”, totales gross y la FAQ de facturación. `TAX_RATE = 0`; precios finales `01 $5,900 / 02 $2,900 + $599 / 03 $7,900 + $699`; hosting de los tres paquetes en VPS (Hetzner) con Cloudflare solo como DNS/CDN; el 01 incluye el primer año y renueva a `$1,200/año` (3 años: `$8,300 / $20,870 / $28,870`); calculadora default Starter + IVA (`$2,018.40`) vs 03 final (`+$43,792`, ROI ~6 meses); comparativa con ahorros `$43,792.40 / $68,848.40 / $95,157.20`; versión `v5.7.5`, `?v=13.5`, `56/56` tests *(10-Dic-2026)*.
- **Refresh Editorial con Marca CrisDev y Alcance en FAQ (Feature 028):** `css/editorial.css` como capa visual: Fraunces + Inter, paleta `#1A365D / #0077B6 / #F8F9FA` (oscuro `#0A0F1D / #111C35 / #38BDF8`), sin eyebrows en mayúsculas, gradientes ni sombras pesadas; hero con captura real; pricing simplificado a 3 tarjetas; tabla de alcance, exclusiones y add-ons movidas a FAQ (17 preguntas, paridad 17/17); versión `v5.8.0`, `?v=14.0`, `56/56` tests *(10-Dic-2026)*. Commit `bb71b26`, desplegada en producción. Commit de cierre documental: a291894.



