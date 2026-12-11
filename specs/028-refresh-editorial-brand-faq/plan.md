# Plan técnico — Feature 028

## 1. Contenido y arquitectura

- `index.html`: mover `pricing-scope-card`, `pricing-addons-card` y las exclusiones a `#faq`; retirar de pricing el aviso de publicidad y la nota de desarrollo a medida por estar ya cubiertos en FAQ 3 y FAQ 9.
- Reemplazar la FAQ 6 por “¿Qué incluye cada paquete y dónde se aloja mi web?” y añadir “¿Qué no incluye y qué puedo agregar después?”.
- Actualizar JSON-LD FAQPage a 17 preguntas.
- Simplificar las tarjetas de pricing y enlazar a `#faq`.

## 2. Sistema visual

- `css/editorial.css`: capa de refresh cargada después de los componentes.
- Tokens de marca: `#1A365D`, `#0077B6`, `#F8F9FA`, `#E2E8F0`; oscuro `#0A0F1D`, `#111C35`, `#38BDF8`.
- Tipografía: Fraunces (títulos) + Inter (cuerpo/datos); sentence case; sin eyebrows en mayúsculas.
- Tarjetas: borde 1 px, radios 5–9 px, sombras casi nulas; featured con línea superior, sin gradiente.
- Hero editorial a dos columnas con captura real del panel.
- Secciones alineadas a la izquierda; columnas con reglas finas en lugar de tarjetas repetidas.
- Pricing, calculadora, comparativa, FAQ, operador y contacto adaptados a la misma jerarquía.

## 3. Páginas secundarias

- `comparativa-doctoralia.html`, `aviso-de-privacidad.html` y `404.html` cargan Fraunces/Inter y `editorial.css` para mantener consistencia.
- Títulos de comparativa en sentence case y planes sin etiquetas en mayúsculas.

## 4. Pruebas y verificación

- Actualizar `tests/seo-metadata.test.js` a 17/17.
- Actualizar `tests/link-integrity.test.js` para VPS en FAQ y las nuevas preguntas.
- `npm test` en verde.
- Verificación visual 390/1280 en claro y oscuro; auditoría de `text-transform: uppercase`, gradientes y sombras.
- Versión `5.8.0`, `?v=14.0`.

## 5. Cierre

- Actualizar `overview/` y `specs/028`.
- Commit/push solo con autorización explícita.
