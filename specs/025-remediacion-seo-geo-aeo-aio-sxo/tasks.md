# Tareas — Feature 025: Remediación Integral SEO, GEO, AEO, AIO y SXO (`v5.5.0`)

**Estado:** ✅ Completada y Validada (verificación visual con Firefox headless; Chrome DevTools MCP sin instancia activa para inspección de consola interactiva)  
**Referencia:** `specs/025-remediacion-seo-geo-aeo-aio-sxo/spec.md`

---

## Desglose de Tareas Atómicas

- [x] **T1: Documentación SDD inicial (Spec 025)**
  - **Archivos:** `specs/025-remediacion-seo-geo-aeo-aio-sxo/spec.md`, `specs/025-remediacion-seo-geo-aeo-aio-sxo/tasks.md`
  - **Hecho cuando:** `spec.md` y `tasks.md` creados antes de editar código.

- [x] **T2: SEO de borde, rutas limpias sin `.html`, `404.html`, `_redirects`, `robots.txt` y `sitemap.xml`**
  - **Archivos:** `404.html`, `_redirects`, `robots.txt`, `sitemap.xml`, `partials/header.html`, `partials/header-privacy.html`, `partials/footer.html`, `scripts/sync-partials.js`, `index.html`, `comparativa-doctoralia.html`, `aviso-de-privacidad.html`
  - **Hecho cuando:** Cero enlaces internos `.html`, `404.html` con `noindex, nofollow` y rutas root-relative, `sync-partials.js` sincronizando las 4 páginas, `robots.txt` con `OAI-SearchBot` y `sitemap.xml` a `2026-12-02`.

- [x] **T3: Metadatos SEO/GEO y Paridad AEO (Schema.org + FAQs 1:1)**
  - **Archivos:** `index.html`, `comparativa-doctoralia.html`, `aviso-de-privacidad.html`, `css/components/comparison.css`
  - **Hecho cuando:** Cuarteto GEO en todas las páginas, `name="twitter:*"`, `og:locale`, `hreflang`, paridad 16/16 en `index.html` y 7/7 en `comparativa-doctoralia.html`, `UnitPriceSpecification` en ofertas recurrentes, `WebPage`/`BreadcrumbList` en privacidad, y cero estilos inline en `comparativa-doctoralia.html`.

- [x] **T4: Coherencia Matemática 3 Años en Calculadora y Estado SSR Inicial**
  - **Archivos:** `js/modules/savings-calculator.js`, `index.html`, `tests/savings-calculator.test.js`
  - **Hecho cuando:** `pkg1 = $4,800`, `pkg2 = $16,870`, `pkg3 = $20,870`, estado SSR de `index.html` alineado a `pkg3` (`+$27,730 MXN`), y tests de ROI en verde.

- [x] **T5: Actualización de `llms.txt` y Creación de `llms-full.txt` (AIO/LLMO)**
  - **Archivos:** `llms.txt`, `llms-full.txt`
  - **Hecho cuando:** Ambos archivos reflejan cifras exactas, enlaces canónicos limpios (`/comparativa-doctoralia`, `/aviso-de-privacidad`), ubicación y dossier completo.

- [x] **T6: SXO — Botón Flotante Único, Contraste WCAG AA, Landmarks, Teclado, CLS y Limpieza**
  - **Archivos:** `index.html`, `css/main.css`, `css/components/navbar.css`, `css/components/pricing.css`, `css/components/savings-calculator.css`, `css/components/form.css`, `css/components/footer.css`, `js/terminal-effects.js`, `package.json`, `assets/images/`
  - **Hecho cuando:** Solo `.fab-whatsapp` (`#128C7E`), contraste WCAG AA verificado en todos los pares, `<main id="main-content">`, `.skip-to-content`, `:focus-visible`, teclado en tabs/radiogroups, dimensiones en imágenes, objetivos táctiles `44×44 px`, purga de código/assets muertos, cache-busting `?v=11.0` (`v5.5.0`).

- [x] **T7: Ampliación de Suites de Pruebas Automatizadas**
  - **Archivos:** `tests/link-integrity.test.js`, `tests/seo-metadata.test.js`
  - **Hecho cuando:** `npm test` pasa **56/56 pruebas en verde**.

- [x] **T8: Verificación Visual en Navegador**
  - **Hecho cuando:** Capturas verificadas con Firefox headless en desktop (`1280×800`) y móvil (`390×844`) sobre `/`, `/comparativa-doctoralia` y `/404` (`HTTP 200` en todas las rutas locales). *(Nota: el subagente Chrome DevTools MCP no conectó por falta de instancia Chrome con depuración remota).*

- [x] **T9: Cierre Documental SDD y Gobernanza Git**
  - **Archivos:** `specs/025-remediacion-seo-geo-aeo-aio-sxo/tasks.md`, `overview/tasks.md`, `overview/session.md`
  - **Hecho cuando:** Bitácoras actualizadas y resumen presentado al usuario sin ejecutar commit/push.
