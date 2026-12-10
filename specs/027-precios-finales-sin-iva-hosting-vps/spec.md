# Especificación — Feature 027: Precios finales sin IVA, hosting VPS y cuota anual del Paquete 01

**Estado:** ✅ Implementada en local (pendiente commit, deploy y validación legal/contable)
**Fecha:** 2026-12-10
**Referencia:** `docs/constitution.md`, `AGENTS.md`, decisión comercial del 2026-12-10.

---

## 1. Contexto y Diagnóstico

La Feature 026 publicó precios netos “+ IVA” y una FAQ de CFDI 4.0, pero la situación fiscal real de CrisDev es distinta: **no está dado de alta ante el SAT, no traslada IVA y no emite CFDI**. Mantener “+ IVA” o prometer facturación produce un riesgo comercial y legal directo.

Además, el Paquete 01 se anunciaba como “$0/mes en Cloudflare”, aunque la operación real ya corre en un VPS (Hetzner CX22) y Cloudflare solo actúa como DNS/CDN. El hosting del 01 debe tener una regla clara y sostenible: incluido el primer año y renovable a $1,200 MXN/año desde el año 2.

---

## 2. Requisitos Funcionales (Notación EARS)

- **RF-1 (Precios finales):** EL SISTEMA mostrará todos los precios de CrisDev como finales, en MXN, sin “+ IVA” ni “IVA incluido”, en `index.html`, `comparativa-doctoralia.html`, `llms.txt`, `llms-full.txt` y borradores legales.
- **RF-2 (Sin promesa de CFDI):** EL SISTEMA no prometerá CFDI ni factura fiscal mientras CrisDev no esté registrado ante el SAT; retirará la FAQ de facturación y cualquier texto que implique emisión de comprobantes fiscales.
- **RF-3 (Base fiscal única):** LA CONFIGURACIÓN `js/config/pricing.js` usará `TAX_RATE = 0`; los helpers “gross” serán identidad para CrisDev y las referencias de mercado (Doctoralia/Wix/Encuadrado) se mantendrán como precios de lista + IVA.
- **RF-4 (Hosting VPS):** EL SISTEMA afirmará que los tres paquetes se alojan en VPS y que Cloudflare solo provee DNS/CDN; eliminará “Cloudflare $0/mes” como hosting del Paquete 01.
- **RF-5 (Cuota anual del 01):** EL SISTEMA mostrará el Paquete 01 con hosting incluido el primer año y renovación de **$1,200 MXN/año** a partir del año 2; el costo a 3 años será **$8,300 MXN** ($5,900 + 2 × $1,200).
- **RF-6 (Paquetes 02/03):** EL SISTEMA mostrará que VPS, base de datos y soporte están incluidos en la mensualidad/anualidad de 02 ($599/mes o $5,990/año) y 03 ($699/mes o $6,990/año), sin cuota de hosting separada.
- **RF-7 (Calculadora):** LA CALCULADORA usará por defecto Doctoralia Starter con IVA ($2,018.40/mes) contra CrisDev 03 final ($28,870 a 3 años), mostrando un ahorro de **+$43,792 MXN** y “Recuperas el enganche en ~6 meses”; para el Paquete 01 incluirá las dos renovaciones de hosting.
- **RF-8 (Comparativa):** LA COMPARATIVA comparará CrisDev final (sin IVA) contra la lista de Doctoralia + IVA; mostrará Año 1 de 03: $14,890 vs $24,220.80 (ahorro $9,330.80) y a 3 años $28,870 vs $72,662.40 (ahorro $43,792.40), $68,848.40 frente a Plus y $95,157.20 frente a VIP.
- **RF-9 (Documentación y legal):** `llms.txt`, `llms-full.txt`, `legal/` y el playbook de `demo` describirán precios finales, hosting VPS y la renovación del 01; los borradores legales seguirán marcados como **BORRADOR** y no se publicarán.
- **RF-10 (Tests y caché):** LAS PRUEBAS validarán los nuevos importes y la ausencia de claims de IVA/CFDI en contextos de CrisDev; la versión será `5.7.5` y el cache-busting `?v=13.5`.

### Requisitos adversariales

- **RF-ADV-1 (Regresión de claims):** UNA PRUEBA fallará si reaparecen en la landing o comparativa frases como `$5,900 MXN + IVA`, `$2,900 MXN + IVA`, `$7,900 MXN + IVA`, `$599 MXN + IVA`, `$699 MXN + IVA`, `$6,990 MXN + IVA`, `$5,990 MXN + IVA`, `Total con IVA`, `IVA incluido` o `CFDI 4.0`.
- **RF-ADV-2 (Invariantes aritméticos):** LAS PRUEBAS verificarán `pkg1 = $8,300 < pkg2 = $20,870 < pkg3 = $28,870`, que el 01 incluye exactamente dos renovaciones de hosting y que el 03 conserva el ahorro y ROI esperados.

---

## 3. Fuera de Alcance

- No se regulariza la situación fiscal ni se implementa facturación/CFDI.
- No se publican los borradores legales; requieren revisión de abogado y contador.
- No se cambia la arquitectura del VPS ni el proveedor de infraestructura.
- No se autoriza commit/push; queda sujeto a confirmación explícita del usuario.

---

## 4. Criterios de Aceptación

1. `npm test` pasa en verde con los nuevos importes y el guard de regresión.
2. La landing no muestra “+ IVA”, “IVA incluido”, “Total con IVA” ni promesas de CFDI para CrisDev.
3. El Paquete 01 muestra “Precio final”, hosting incluido el primer año y $1,200 MXN/año desde el año 2.
4. La calculadora muestra por defecto `$28,870` vs `$72,662`, ahorro `+$43,792` y ROI de ~6 meses.
5. El Paquete 01 a 3 años suma `$8,300` en la calculadora y en `llms-full.txt`.
6. La comparativa muestra los ahorros `$43,792.40 / $68,848.40 / $95,157.20` y el Año 1 `$9,330.80`.
7. `llms.txt`, `llms-full.txt` y `legal/` describen VPS + Cloudflare como CDN/DNS, sin hosting “gratis”.
8. Verificación visual en 390 px y 1280 px sin desbordes ni errores de consola.
