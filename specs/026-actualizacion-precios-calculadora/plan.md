# Plan Técnico — Feature 026: Actualización de Precios y Simplificación de la Calculadora

**Referencia:** `specs/026-actualizacion-precios-calculadora/spec.md`

## 1. Fuente única de precios

Crear `js/config/pricing.js` con:

```js
export const PRICING = {
  pkg1: { setup: 5900, monthly: 0,   annual: 0,    label: 'Presencia Digital', short: 'Solo web' },
  pkg2: { setup: 2900, monthly: 599, annual: 5990, label: 'Plataforma Clínica', short: 'Solo plataforma' },
  pkg3: { setup: 7900, monthly: 699, annual: 6990, label: 'Consultorio Inteligente', short: 'Web + plataforma' }
};
```

La calculadora lo importa. El HTML estático se actualiza a mano; los tests verifican la paridad.

## 2. Calculadora

- Reemplazar las 3 píldoras por un `radiogroup` de 2 opciones (Sí/No tiene web) y un enlace secundario para el Paquete 01.
- Mantener slider y 4 presets; corregir la etiqueta `Doctoralia Plus $2,370` a `Doctoralia VIP`.
- `calculateSavings(monthlyExpense, packageType)`:
  - `saasTotal = expense × 36`
  - `crisdevTotal = setup + 3 × annual`
  - `netSavings = saasTotal − crisdevTotal`
  - `roiMonths = ceil(setup / (expense − annual/12))` solo si hay ahorro.
- Estado negativo: tarjeta `card-negative`, sin badge, CTA de asesoría.
- Renombrar el badge a “Recuperas el enganche en ~X meses”.
- Añadir nota de plan anual, fecha y comisiones.
- `aria-live="polite"` en el grid de resultados.
- `trackEvent` opcional vía `CustomEvent` y `window.plausible` si existe.

## 3. Textos y SEO

- `index.html`: tarjetas, JSON-LD `Offer`, FAQ Schema y FAQ visible, tabla comparativa, CTAs de WhatsApp, valores iniciales de la calculadora, `dateModified`.
- `comparativa-doctoralia.html`: tabla, FAQ, meta description, `dateModified`.
- `llms.txt` / `llms-full.txt`: precios, anualidades y ahorros.

## 4. Tests

- `tests/savings-calculator.test.js`: importar `PRICING`; actualizar casos y expectativas.
- `tests/link-integrity.test.js`: actualizar aserciones de precios.
- Añadir casos: `pkg1` 3 años `$5,900`; `pkg2` `$20,870`; `pkg3` `$28,870`; negativo a `$400`.

## 5. Versión y despliegue

- `package.json`: `5.6.0`.
- `?v=12.0` en CSS/JS de `index.html` y `comparativa-doctoralia.html`.
- `sitemap.xml`: `lastmod` `2026-12-10`.
- `npm test`, verificación visual y `npm run ping:indexnow` tras desplegar.

## 6. Riesgos

- El Año 1 del Paquete 03 deja de mostrar un ahorro grande; el copy debe hablar de 3 años y comisiones, no de “ahorras desde el año 1”.
- Los tests de precios son frágiles por diseño; se actualizan junto con la spec.
- El HTML estático no comparte la config; la paridad se garantiza con tests, no con build step.
