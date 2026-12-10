# Acuerdo de Nivel de Servicio (SLA) — CrisDev

> **BORRADOR para revisión legal.** No publicar sin validación.
> Versión de borrador: 2026-12-10.

## 1. Alcance

Aplica a la Plataforma Clínica y al Consultorio Inteligente (Paquetes 02 y 03). No aplica al sitio web del Paquete 01, alojado en VPS con Cloudflare como CDN/DNS.

## 2. Disponibilidad

- **Objetivo de disponibilidad mensual:** 99.5%, medida sobre la Plataforma (panel y API), excluyendo mantenimiento programado y causas externas.
- **Mantenimiento programado:** ventanas fuera de horario laboral, con aviso de 48 h cuando sea posible.
- **Exclusiones:** fuerza mayor, ataques, fallas de Cloudflare/Hetzner/Resend, red del Cliente, mal uso, contenido del Cliente, cambios no autorizados.

## 3. Soporte

| Nivel | Ejemplo | Primera respuesta | Resolución objetivo |
|---|---|---|---|
| Crítico | Plataforma caída, pérdida de acceso, brecha | 4 h hábiles | 8 h o workaround |
| Alto | Agenda/expedientes con error grave | 8 h hábiles | 24 h |
| Medio | Error funcional no bloqueante | 24 h hábiles | 48–72 h |
| Bajo | Duda, ajuste menor, mejora | 48 h hábiles | Siguiente ciclo |

- Horario: L–V 9:00–18:00 (America/Mexico_City), excepto festivos.
- Canal: WhatsApp/correo acordado.
- Incluye 2 h/mes de soporte. Excedente: `$400 MXN/h`.
- No incluye desarrollo de nuevas funciones, migraciones, contenido ni cambios de alcance.

## 4. Respaldos y recuperación

- Respaldos diarios cifrados.
- Retención: 30 días.
- **RPO:** 24 h. **RTO:** 8 h hábiles.
- Restauración a solicitud del Cliente; CrisDev confirma alcance y tiempo.
- El Cliente puede exportar CSV y solicitar adjuntos.

## 5. Incidentes y comunicación

CrisDev informará:
- Confirmación del incidente y alcance.
- Medidas de contención.
- Estimación de resolución.
- Postmortem breve para incidentes críticos.

## 6. Créditos

Si la disponibilidad mensual cae por debajo de 99.5% por causas imputables a CrisDev:
- 99.0–99.49%: 5% del fee mensual.
- 98.0–98.99%: 10%.
- <98.0%: 15%.
Los créditos se aplican a la siguiente factura y no son acumulables. El Cliente debe solicitarlos en 15 días.

## 7. Seguridad y datos

Aplica el DPA y el Anexo II. CrisDev no accede a datos clínicos salvo para soporte autorizado o incidente, con confidencialidad.

## 8. Terminación

El SLA aplica mientras el servicio esté activo. Las obligaciones de confidencialidad, datos y limitación de responsabilidad sobreviven.

## 9. Contacto

Cristhian Ruiz / CrisDev · `cristhian.ruiz.c@hotmail.com` · `+52 81 3093 8884`.

> **Nota:** 99.5% es un objetivo razonable para un solo VPS; no prometer 99.9% sin alta disponibilidad. Validar con abogado y con la infraestructura real.
