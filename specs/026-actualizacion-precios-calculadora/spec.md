# Especificación — Feature 026: Actualización de Precios y Simplificación de la Calculadora (`v5.6.0`)

**Estado:** ✅ Completada en local (pendiente commit, deploy y revisión legal)  
**Fecha:** 2026-12-10  
**Referencia:** `docs/constitution.md`, `AGENTS.md`, análisis de costos y rentabilidad de CrisDev (2026-12-10).

---

## 1. Contexto y Diagnóstico

La landing mantiene el catálogo aprobado en octubre de 2026 (`$4,800` / `$1,900 + $499` / `$5,900 + $499`), pero la operación real ya no lo sostiene:

1. El Paquete 02 se vende a `$1,900` de setup, por debajo del costo de onboarding (base de datos, contenedor, soporte y despliegue).
2. La mensualidad de `$499` está por debajo del mercado comparable (Mindly: `$390–$1,390/mes`; Doctoralia Starter: `$1,350/mes`).
3. La calculadora usa los precios viejos hardcodeados en cuatro lugares (`js/modules/savings-calculator.js`, HTML inicial, tests y `llms`), tiene un estado consultivo con `+$9,600` fijo y un badge de ROI que solo amortiza el enganche.
4. El playbook de ventas del repo `demo` cotiza una estructura distinta a la landing (Paquete 02 = `$5,900 + $499`; Paquete 03 = `$3,900 + $499`), lo que puede producir cotizaciones inconsistentes.

El 10 de diciembre de 2026 se aprobó el escalón **puente** de precios:

| Paquete | Setup | Mensual | Anual |
|---|---:|---:|---:|
| 01 · Presencia Digital | $5,900 | $0 | — |
| 02 · Plataforma Clínica | $2,900 | $599 | $5,990 |
| 03 · Consultorio Inteligente | $7,900 | $699 | $6,990 |

---

## 2. Requisitos Funcionales (Notación EARS)

- **RF-1 (Catálogo único):** EL SISTEMA mostrará el catálogo puente en `index.html`, `comparativa-doctoralia.html`, `llms.txt` y `llms-full.txt`, con paridad exacta en setup, mensualidad, anualidad, esquemas 50/50 y totales a 3 años.
- **RF-2 (Matemática a 3 años):** EL SISTEMA calculará `pkg1 = $5,900`, `pkg2 = $2,900 + 3 × $5,990 = $20,870` y `pkg3 = $7,900 + 3 × $6,990 = $28,870`, garantizando `pkg1 < pkg2 < pkg3`.
- **RF-3 (Ahorros vs Doctoralia):** EL SISTEMA mostrará los ahorros netos a 3 años contra Starter (`$48,600`), Plus (`$58,320`) y VIP (`$85,320`): `pkg1 = $42,700`; `pkg2 = $27,730 / $37,450 / $64,450`; `pkg3 = $19,730 / $29,450 / $56,450`.
- **RF-4 (Año 1 transparente):** EL SISTEMA expresará el Año 1 con plan anual (`pkg2 = $8,890`; `pkg3 = $14,890`) y evitará afirmar un ahorro que no exista con pago mensual (`pkg3 = $16,288`, prácticamente empate con Starter `$16,200`).
- **RF-5 (Calculadora simplificada):** LA CALCULADORA tendrá dos decisiones: gasto mensual actual (slider + 4 presets) y “¿ya tienes página web?” (Sí → Paquete 02; No → Paquete 03), con un enlace secundario para el Paquete 01.
- **RF-6 (Una sola fuente de precios):** EL SISTEMA centralizará los importes en `js/config/pricing.js`; la calculadora y los tests lo importarán y no duplicarán constantes.
- **RF-7 (ROI honesto):** EL SISTEMA reemplazará “Se amortiza en ~X meses” por “Recuperas el enganche en ~X meses”, calculado sobre el setup y el ahorro mensual del plan anual; si el ahorro neto es negativo, ocultará el badge y mostrará un estado sobrio sin promesas.
- **RF-8 (Copy de comisiones):** LA CALCULADORA incluirá una nota visible de que el cálculo usa plan anual, precios de referencia a diciembre de 2026 y no incluye comisiones del 15–20% por cita de los directorios.
- **RF-9 (Accesibilidad):** LOS RESULTADOS se anunciarán con `aria-live="polite"`, el selector de web será un `radiogroup` navegable con flechas, y los controles mantendrán foco visible y contraste WCAG 2.1 AA.
- **RF-10 (Tests y caché):** EL SISTEMA actualizará las suites nativas a los nuevos importes, incrementará la versión a `5.6.0`, el cache-busting a `?v=12.0`, el `dateModified` a `2026-12-10` y el `sitemap.xml`.

---

## 3. Fuera de Alcance

- No se cambia la arquitectura de despliegue ni el backend.
- No se añade pasarela de pago ni facturación.
- No se publican contratos definitivos: solo se crean borradores en `legal/` para revisión de abogado/contador.
- Se actualiza el playbook del repo `demo` como documentación alineada a la landing.

---

## 4. Actualización 2026-12-10 — IVA, alcance y comparativa

Se aprobaron y aplicaron estos cambios adicionales:

- **IVA:** los precios son netos + IVA (16%). La página muestra el neto y el total con IVA; se añadió FAQ de CFDI 4.0 del servicio. Los honorarios del profesional a sus pacientes no se facturan por CrisDev.
- **Alcance:** 8 páginas, 2 rondas de revisión, 1 formulario, 1 usuario administrador, 500 MB por consultorio, 2 h/mes de soporte, respaldos diarios con 30 días de retención, CSV + adjuntos por solicitud, `.com` del 03 solo con plan anual.
- **Add-ons:** página extra $1,200; sección $600; ronda $400/h; instrumento $500; Recursos desde $3,500 + $500/instrumento; migración $500–$1,500; usuario adicional desde $1,500 + mensualidad; portal desde $8,000; cobros desde $5,000 + pasarela; capacitación $800/sesión; soporte extra $400/h; urgencia +20–30%.
- **Comparativa:** Doctoralia PRO con lista regular + IVA (Starter $1,740, Plus $2,340, VIP $2,970), fecha diciembre 2026; se retiró el claim no verificado de 15–20% + 5%; se añadió metodología/fuentes y trademark disclaimer.
- **Cálculo con IVA:** 01 $6,844; 02 $24,209.20; 03 $33,489.20 a 3 años. Ahorros del 03 vs lista regular: $39,173.20 / $64,229.20 / $90,538.
- **Calculadora:** presets gross ($464 / $1,148.40 / $2,018.40 / $3,445.20), slider hasta $4,000, badge “Recuperas el enganche” (~7 meses con Starter).
- **Schema.org:** `valueAddedTaxIncluded: false` en las ofertas; `dateModified` 2026-12-10.
- **Borradores legales:** `legal/` con aviso integral, términos, DPA, aviso para pacientes, SLA, consentimiento y checklist. No publicados; requieren revisión y firma.
- **Playbook `demo`:** precios/IVA/alcance, numeración 02/03, upgrades, mensajes y claims corregidos.
- **Pulido visual:** tiny text 0, icon-tiles 0, side-tabs 0, contraste corregido y FAQ con filtros por categoría.
- **Crecimiento:** plantillas de caso de estudio, guion de video y plan de analítica; puente de eventos Umami/Plausible.
- **Versión:** `5.7.4`, `?v=13.4`.

## 5. Criterios de Aceptación

1. `npm test` pasa en verde (`55/55`) con los nuevos valores.
2. La calculadora muestra `pkg3 = $33,489.20` y `+$39,173.20` por defecto (Starter `$2,018.40/mes` con IVA).
3. El badge dice “Recuperas el enganche en ~7 meses” para `pkg3` a `$2,018.40/mes`.
4. Con `$400/mes` y `pkg3`, no se muestra ahorro ni ROI; aparece el estado sobrio.
5. La página no contiene `4,800`, `1,900`, `5,900 + $499`, `4,990`, `20,870` ni `27,730` como precios vigentes (salvo referencias históricas explícitas).
6. `llms.txt` y `llms-full.txt` coinciden con la landing, con IVA y alcance explícitos.
7. La landing y la comparativa muestran los mismos totales y ahorros con IVA; la comparativa incluye metodología, fecha y trademark disclaimer.
8. La página muestra “+ IVA” y el total con IVA en cada paquete, y una FAQ de CFDI 4.0.
9. Verificación visual en 390 px y 1280 px sin desbordes ni errores de consola.
