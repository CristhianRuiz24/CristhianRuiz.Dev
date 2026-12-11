# Tareas — CrisDev (`cristhianruiz.dev`)

**Estado general:** Features 001 a 028 completadas, probadas y desplegadas en producción (`v5.8.0`, `?v=14.0`, commit `bb71b26`).
**Histórico (Features 001–025):** `overview/archive/tasks-history.md`.

---

# Feature 026: Precios, IVA, Alcance y Comparador (`v5.7.4`, `?v=13.4`)

**Estado:** ✅ Completada (histórica, superada por Feature 027)
**Referencia:** `specs/026-actualizacion-precios-calculadora/tasks.md`

| ID | Tarea | Estado | Nota |
| :--- | :--- | :--- | :--- |
| **T1** | Documentación SDD inicial (Spec 026) | ✅ hecho | `spec.md`, `plan.md` y `tasks.md`. |
| **T2** | Fuente única de precios | ✅ hecho | `js/config/pricing.js` con `TAX_RATE`, precios netos y helpers gross. |
| **T3** | Calculadora simplificada | ✅ hecho | 2 decisiones + enlace pkg1, presets con IVA, estado negativo, badge “Recuperas el enganche” y `aria-live`. |
| **T4** | Precios y copy en la landing | ✅ hecho | Tarjetas + IVA/gross, JSON-LD, FAQ, tabla comparativa, CTAs y estado inicial. |
| **T5** | Comparativa Doctoralia | ✅ hecho | Lista regular + IVA (Starter $1,740, Plus $2,340, VIP $2,970); `$33,489.20` a 3 años; ahorros `39,173.20 / 64,229.20 / 90,538`. |
| **T6** | AIO/LLMO | ✅ hecho | `llms.txt` y `llms-full.txt` alineados con IVA y alcance. |
| **T7** | Tests y versión | ✅ hecho | `55/55` en verde, `v5.7.4`, `?v=13.4`, `sitemap.xml` al 2026-12-10. |
| **T8** | Verificación visual | ✅ hecho | 390px y 1280px sin overflow, consola limpia, calculadora operativa. |
| **T9** | IVA + CFDI | ✅ hecho | Precios netos + IVA/gross; FAQ “¿Emiten factura?” con CFDI 4.0 del servicio. |
| **T10** | Alcance y add-ons | ✅ hecho | Tabla de 8 páginas/2 rondas/2 h/500 MB/1 admin; “qué no incluye” y tabla de add-ons. |
| **T11** | Legal y marcas | ✅ hecho | Metodología/fuentes, disclaimer de Doctoralia®, tono neutral y retiro del 15–20% no verificado. |
| **T12** | Documentación y verificación | ✅ hecho | `overview/` actualizado, JSON-LD válido, `git diff --check` limpio. |
| **T13** | Borradores legales | ✅ hecho | `legal/`: aviso integral, términos, DPA, aviso pacientes, SLA, consentimiento, checklist. No publicados. |
| **T14** | Playbook `demo` | ✅ hecho | Precios/IVA/alcance v5.7.3, numeración 02/03, upgrades, mensajes y claims corregidos. |
| **T15** | Pulido visual | ✅ hecho | Tiny text 0, icon-tiles 0, side-tabs 0, contraste 2 avisos, FAQ con filtros. |
| **T16** | Casos, video y analítica | ✅ hecho | Plantillas `docs/` y puente de eventos Umami/Plausible; falta grabar/configurar ID. |

**Backlog posterior (no incluido en 026):**
- [ ] P1: revisión legal/contable y firma de términos, DPA, aviso para pacientes y SLA; publicar solo después.
- [ ] P1: consentimientos escritos de Laura/Viviana/Frida/César para casos de estudio.
- [ ] P2: grabar video demo de 60–90 s con datos ficticios.
- [ ] P2: crear sitio en Umami/Plausible y añadir `data-website-id`.
- [ ] P2: pulir nested cards, stragglers, line-length y wide-tracking.
- [ ] P2: revisar 2FA y cifrado en reposo de la base antes de claims de seguridad.
- [ ] P2: commit/push y deploy.

---

# Feature 027: Precios finales sin IVA y Hosting VPS (`v5.7.5`, `?v=13.5`)

**Estado:** ✅ Desplegada en producción (commit `d2ae251`)
**Referencia:** `specs/027-precios-finales-sin-iva-hosting-vps/tasks.md`

| ID | Tarea | Estado | Nota |
| :--- | :--- | :--- | :--- |
| **T1** | Documentación SDD inicial (Spec 027) | ✅ hecho | `spec.md`, `plan.md` y `tasks.md`. |
| **T2** | Fuente única sin IVA | ✅ hecho | `TAX_RATE = 0`; `pkg1` a 3 años `$8,300` con dos renovaciones de hosting. |
| **T3** | Calculadora | ✅ hecho | Default Starter + IVA (`$2,018.40`) vs 03 final; `+$43,792`; ROI ~6 meses; sin claim 15–20%. |
| **T4** | Landing | ✅ hecho | Precios finales, VPS, `$1,200/año` del 01, sin FAQ CFDI, JSON-LD final. |
| **T5** | Comparativa | ✅ hecho | Ahorros `$43,792.40 / $68,848.40 / $95,157.20`; Año 1 `$9,330.80`. |
| **T6** | AIO y legal | ✅ hecho | `llms`, `llms-full`, `legal/` y playbook `demo` alineados. |
| **T7** | Tests, guard y versión | ✅ hecho | `56/56`, RF-ADV-1/2, `v5.7.5`, `?v=13.5`. |
| **T8** | Verificación visual | ✅ hecho | 390 px y 1280 px sin overflow; consola sin errores; calculadora 01/02/03 operativa. |
| **T9** | Commit y deploy | ✅ hecho | Commit `d2ae251` y push a `origin/main`; producción verificada (`HTTP 200`, “Precio final”, “$1,200 MXN/año”, sin IVA/CFDI). |

**Backlog posterior (no incluido en 027):**
- [ ] P1: revisión legal/contable y firma de términos, DPA, aviso para pacientes y SLA; publicar solo después.
- [ ] P1: consentimientos escritos de Laura/Viviana/Frida/César para casos de estudio.
- [ ] P2: grabar video demo de 60–90 s con datos ficticios.
- [ ] P2: crear sitio en Umami/Plausible y añadir `data-website-id`.
- [x] P2: commit/push y deploy (commit `d2ae251`).

---

# Feature 028: Refresh editorial con marca CrisDev y alcance en FAQ (`v5.8.0`, `?v=14.0`)

**Estado:** ✅ Desplegada en producción (commit `bb71b26`)
**Referencia:** `specs/028-refresh-editorial-brand-faq/tasks.md`

| ID | Tarea | Estado | Nota |
| :--- | :--- | :--- | :--- |
| **T1** | Documentación SDD inicial (Spec 028) | ✅ hecho | `spec.md`, `plan.md` y `tasks.md`. |
| **T2** | Alcance, exclusiones y add-ons a FAQ | ✅ hecho | Pricing sin tablas; FAQ con alcance completo. |
| **T3** | FAQ de paquetes y hosting | ✅ hecho | 17 FAQs; VPS privado explicado una vez; tabla desplegable. |
| **T4** | Capa editorial con marca | ✅ hecho | Azul marino/azul clínico; Fraunces + Inter; sin uppercase ni gradientes. |
| **T5** | Hero y secciones | ✅ hecho | Captura real; headers izquierda; columnas con reglas finas. |
| **T6** | Pricing y páginas secundarias | ✅ hecho | 3 tarjetas + enlace a FAQ; comparativa/legal/404 alineadas. |
| **T7** | Tests, versión y documentación | ✅ hecho | `56/56`, `17/17`, `v5.8.0`, `?v=14.0`. |
| **T8** | Verificación visual y commit | ✅ hecho | 390/1280 claro/oscuro sin overflow ni errores; commit `bb71b26`, push y producción verificada. |

**Backlog posterior (no incluido en 028):**
- [ ] P1: revisión legal/contable y firma de documentos; publicar solo después.
- [ ] P1: consentimientos de casos de estudio.
- [ ] P2: grabar video demo y configurar Umami/Plausible.
- [x] P2: commit/push y deploy (commit `bb71b26`).

Estados: ⬜ pendiente · 🔄 en curso · ✅ hecho · ⛔ bloqueado · ⏸️ pospuesta
