# Tareas — Feature 026: Precios, IVA, Alcance y Comparador

**Referencia:** `specs/026-actualizacion-precios-calculadora/spec.md`

- [x] **T1: Spec, plan y tareas**
  - **Archivos:** `specs/026-actualizacion-precios-calculadora/{spec,plan,tasks}.md`
  - **Hecho cuando:** existen antes de tocar código.

- [x] **T2: Configuración única de precios**
  - **Archivos:** `js/config/pricing.js`
  - **Hecho cuando:** exporta `PRICING` con los 3 paquetes y etiquetas.

- [x] **T3: Calculadora simplificada**
  - **Archivos:** `js/modules/savings-calculator.js`, `index.html`, `css/components/savings-calculator.css`
  - **Hecho cuando:** 2 decisiones + enlace pkg1, resultados dinámicos, estado negativo, badge honesto, nota de comisiones y `aria-live`.

- [x] **T4: Precios y copy en la landing**
  - **Archivos:** `index.html`
  - **Hecho cuando:** tarjetas, JSON-LD, FAQ, tabla, CTAs y estado inicial usan el catálogo puente.

- [x] **T5: Comparativa Doctoralia**
  - **Archivos:** `comparativa-doctoralia.html`, `css/components/comparison.css`
  - **Hecho cuando:** lista regular + IVA (Starter $1,740, Plus $2,340, VIP $2,970), 3 años `$33,489.20`, ahorros `39,173.20 / 64,229.20 / 90,538`, metodología/fuentes y trademark disclaimer.

- [x] **T6: AIO/LLMO**
  - **Archivos:** `llms.txt`, `llms-full.txt`
  - **Hecho cuando:** precios, totales y ahorros coinciden con la landing.

- [x] **T7: Tests y versión**
  - **Archivos:** `tests/savings-calculator.test.js`, `tests/link-integrity.test.js`, `tests/seo-metadata.test.js`, `package.json`, `sitemap.xml`
  - **Hecho cuando:** `npm test` en verde (`55/55`), versión `5.7.4` y `?v=13.4`.

- [x] **T8: Verificación visual**
  - **Hecho cuando:** 390 px y 1280 px sin desbordes, consola limpia y calculadora operativa.

- [x] **T9: IVA y CFDI**
  - **Archivos:** `index.html`, `js/config/pricing.js`, `js/modules/savings-calculator.js`
  - **Hecho cuando:** precios netos + IVA/gross, `valueAddedTaxIncluded: false` y FAQ de CFDI 4.0.

- [x] **T10: Alcance y add-ons**
  - **Archivos:** `index.html`, `css/components/pricing.css`, `js/config/pricing.js`
  - **Hecho cuando:** tabla de 8 páginas/2 rondas/2 h/500 MB/1 admin, “qué no incluye” y tabla de add-ons.

- [x] **T11: Legal y marcas**
  - **Archivos:** `index.html`, `comparativa-doctoralia.html`, `llms.txt`, `llms-full.txt`
  - **Hecho cuando:** metodología/fuentes, trademark disclaimer, tono neutral y retiro del 15–20% no verificado.

- [x] **T12: Documentación y verificación**
  - **Archivos:** `overview/session.md`, `overview/tasks.md`, `overview/architecture.md`
  - **Hecho cuando:** documentación actualizada, JSON-LD válido y `git diff --check` limpio.

- [x] **T13: Borradores legales**
  - **Archivos:** `legal/*.md`
  - **Hecho cuando:** aviso integral, términos, DPA, aviso pacientes, SLA, consentimiento y checklist existen como borradores no publicados.

- [x] **T14: Playbook `demo`**
  - **Archivos:** `demo/docs/playbook-ventas-onboarding.md`
  - **Hecho cuando:** precios/IVA/alcance v5.7.3, numeración 02/03, upgrades, mensajes y claims corregidos.

- [x] **T15: Pulido visual**
  - **Archivos:** `css/main.css`, `css/components/{hero,terminal,pricing,comparison,faq,trust-operator,savings-calculator}.css`, `index.html`, `js/terminal-effects.js`
  - **Hecho cuando:** tiny text 0, icon-tiles 0, side-tabs 0, contraste corregido y FAQ con filtros.

- [x] **T16: Casos, video y analítica**
  - **Archivos:** `docs/case-study-template.md`, `docs/video-demo-script.md`, `docs/analytics-plan.md`, `js/terminal-effects.js`
  - **Hecho cuando:** plantillas y puente de eventos listos; falta grabar/configurar ID.
