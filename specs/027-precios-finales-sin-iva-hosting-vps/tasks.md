# Tareas — Feature 027: Precios finales sin IVA y hosting VPS

**Referencia:** `specs/027-precios-finales-sin-iva-hosting-vps/spec.md`

- [x] **T1: Spec, plan y tareas**
  - **Archivos:** `specs/027-precios-finales-sin-iva-hosting-vps/{spec,plan,tasks}.md`
  - **Hecho cuando:** existen antes de tocar código.

- [x] **T2: Configuración fiscal y costo a 3 años**
  - **Archivos:** `js/config/pricing.js`
  - **Hecho cuando:** `TAX_RATE = 0` y `pkg1` suma dos renovaciones de hosting ($8,300).

- [x] **T3: Calculadora**
  - **Archivos:** `js/modules/savings-calculator.js`, `index.html`
  - **Hecho cuando:** default 03 vs Starter + IVA, ahorro $43,792, ROI ~6 meses; pkg1 con renovaciones; sin claim 15–20%.

- [x] **T4: Landing**
  - **Archivos:** `index.html`
  - **Hecho cuando:** precios finales, hosting VPS, 01 con $1,200/año, sin FAQ CFDI y JSON-LD coherente.

- [x] **T5: Comparativa**
  - **Archivos:** `comparativa-doctoralia.html`
  - **Hecho cuando:** CrisDev final vs Doctoralia + IVA, ahorros $43,792.40 / $68,848.40 / $95,157.20 y Año 1 $9,330.80.

- [x] **T6: AIO y legal**
  - **Archivos:** `llms.txt`, `llms-full.txt`, `legal/*.md`, `docs/playbook-ventas-onboarding.md` (repo `demo`)
  - **Hecho cuando:** describen precios finales, VPS, renovación del 01 y estado fiscal sin CFDI.

- [x] **T7: Tests y versión**
  - **Archivos:** `tests/savings-calculator.test.js`, `tests/link-integrity.test.js`, `tests/seo-metadata.test.js`, `package.json`
  - **Hecho cuando:** `npm test` en verde, guard RF-ADV-1 activo, `5.7.5`, `?v=13.5`.

- [x] **T8: Verificación visual**
  - **Hecho cuando:** 390 px y 1280 px sin desbordes, consola limpia y calculadora operativa.

- [ ] **T9: Commit y deploy**
  - **Hecho cuando:** el usuario autoriza explícitamente commit/push y se valida en producción.
