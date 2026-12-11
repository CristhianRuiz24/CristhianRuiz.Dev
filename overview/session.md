# Sesión activa — CrisDev (`cristhianruiz.dev`)

**Última actualización:** 2026-12-10
**Fase SDD actual:** Cierre de Ciclo — Feature 028 desplegada en producción (`v5.8.0`, `?v=14.0`, commit `bb71b26`).

## Feature 028 — Refresh editorial con marca CrisDev y alcance en FAQ (2026-12-10, desplegada)

- **Alcance en FAQ:** la tabla de “qué incluye”, la lista de “qué no incluye” y la tabla de add-ons salieron de pricing y viven en FAQ. Pricing quedó en tres tarjetas con precio, pago 50/50 y enlace a la FAQ.
- **FAQ de paquetes:** 17 preguntas; “¿Qué incluye cada paquete y dónde se aloja mi web?” resume 01/02/03 y explica que todas las webs/plataformas viven en un VPS privado administrado por CrisDev; “¿Qué no incluye y qué puedo agregar después?” concentra exclusiones y add-ons.
- **Marca:** se restauró la paleta CrisDev (`#1A365D`, `#0077B6`, `#F8F9FA`; oscuro `#0A0F1D`, `#111C35`, `#38BDF8`) tras una primera iteración cálida que se salió de la identidad.
- **Jerarquía editorial:** Fraunces para títulos + Inter para cuerpo/datos; sentence case; sin etiquetas Eyebrow en mayúsculas; sin gradientes en tarjetas; bordes de 1 px y sombras casi nulas.
- **Hero y secciones:** captura real del panel en el hero, secciones alineadas a la izquierda, columnas con reglas finas en lugar de tarjetas repetidas; se retiraron los tres pilares genéricos de web.
- **Páginas secundarias:** comparativa, privacidad y 404 heredan tipografía y paleta.
- **Tests:** `56/56` en verde; paridad FAQ `17/17`; guard de IVA/CFDI intacto.
- **Cierre:** verificación visual 390/1280 en claro y oscuro sin overflow ni errores; commit `bb71b26` y push `2bd8ac9..bb71b26`; producción verificada con 17 FAQs, 3 tarjetas, alcance fuera de pricing y paleta de marca.
- **Pendiente externo:** revisión legal/contable, consentimientos, video y analítica.

## Feature 027 — Precios finales, hosting VPS y cuota anual del 01 (histórico, desplegado)

- CrisDev sin IVA/CFDI; precios finales y hosting en VPS con Cloudflare como DNS/CDN.
- 01 `$5,900` + `$1,200/año` desde el año 2 (`$8,300` a 3 años); 02 `$20,870`; 03 `$28,870`.
- Calculadora y comparativa recalculadas; commit `d2ae251` desplegado en producción.

## Feature 026 — Catálogo puente, IVA, alcance y comparador (histórico, superado por 027)

- Publicó precios netos + IVA y FAQ de CFDI 4.0; la Feature 027 revirtió ese modelo porque CrisDev no está dado de alta ante el SAT.
- Conserva el alcance explícito (8 páginas, 2 rondas, 1 formulario, 1 admin, 500 MB, 2 h/mes, respaldos 30 días), la tabla de add-ons y la comparativa con metodología/fuentes.
- Conserva el pulido visual (tiny text 0, icon-tiles 0, side-tabs 0, FAQ con filtros) y los borradores legales en `legal/`.

## En qué quedó el proyecto

- **Features 001 a 028:** Todas especificadas, implementadas, probadas, validadas y desplegadas en `origin/main` (`v5.8.0`, cache-busting `?v=14.0`, commit `bb71b26`).
- **Tríada Comercial en Producción (referencia 3 años):**
  - **Paquete 01:** Presencia Digital (Solo Web) — $4,800 MXN pago único ($4,800 a 3 años).
  - **Paquete 02:** Plataforma Clínica (Solo Software) — $1,900 MXN setup + $499 MXN/mes ($16,870 a 3 años con anualidad).
  - **Paquete 03:** Consultorio Inteligente (Web + Plataforma · Destacado) — $5,900 MXN setup + $499 MXN/mes ($20,870 a 3 años con anualidad).
- **Suite de Pruebas Automatizadas:** 56/56 tests pasando al 100% en verde con `node:test` nativo.
- **Redirección `www → apex` e IndexNow:** `www.cristhianruiz.dev` responde `HTTP/2 301` hacia `https://cristhianruiz.dev/` e IndexNow notificó con `HTTP 200` a Bing/Copilot/Perplexity.

**Próximo paso:** revisión legal/contable de legal/, consentimientos de casos, video demo y analítica; reindexar en GSC tras el refresh.
