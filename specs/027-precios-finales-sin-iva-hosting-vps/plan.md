# Plan técnico — Feature 027

## 1. Fuente única de precios

- `js/config/pricing.js`: `TAX_RATE = 0`; `PRICING.pkg1.hostingAnnual = 1200` y `hostingIncludedFirstYear = true`.
- `getThreeYearCost('pkg1')` suma `setup + hostingAnnual × 2` (años 2 y 3); 02/03 conservan `setup + annual × 3`.
- Las referencias de mercado permanecen gross: Doctoralia Starter $2,018.40, Plus $2,714.40 y VIP $3,445.20.

## 2. Landing

- Tarjetas: precios finales; 01 con hosting VPS incluido el primer año y $1,200/año después; 02/03 con VPS y soporte incluidos.
- Calculadora: estado inicial 03 ($28,870), gasto por defecto $2,018.40, ahorro +$43,792 y ROI ~6 meses; texto del 01 con dos renovaciones.
- JSON-LD: `valueAddedTaxIncluded: true` (el precio mostrado ya es el total); retirar la FAQ de CFDI y dejar 16 FAQs.
- Tabla comparativa, notas y add-ons sin “+ IVA”.

## 3. Comparativa

- CrisDev final vs Doctoralia lista + IVA.
- Año 1 de 03: $14,890 vs $24,220.80; ahorro $9,330.80.
- 3 años: $28,870 vs $72,662.40 / $97,718.40 / $124,027.20; ahorros $43,792.40 / $68,848.40 / $95,157.20.
- Metodología y footnote explican la base fiscal distinta.

## 4. AIO y legal

- `llms.txt` y `llms-full.txt`: precios finales, VPS, renovación del 01 y ahorros recalculados.
- `legal/`: términos con hosting del 01 y estado fiscal; SLA y tablas de subprocesadores con VPS + Cloudflare DNS/CDN.
- Playbook `demo`: precios finales, hosting VPS y claims corregidos.

## 5. Pruebas

- Actualizar `tests/savings-calculator.test.js` (pkg1 = $8,300; ahorros/ROI).
- Actualizar `tests/link-integrity.test.js` (textos finales, totales y guard RF-ADV-1).
- `tests/seo-metadata.test.js`: paridad FAQ 16/16.
- `npm test` debe quedar en verde antes de verificación visual.

## 6. Versión y cierre

- `package.json` a `5.7.5`; `?v=13.5` en HTML y módulos JS.
- Verificación visual 390 px y 1280 px.
- Sin commit/push hasta autorización explícita.
