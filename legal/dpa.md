# Acuerdo de Encargo de Tratamiento de Datos Personales (DPA) — CrisDev

> **BORRADOR para revisión legal.** No publicar ni firmar sin validación de abogado.
> Versión de borrador: 2026-12-10.

## 1. Partes y roles

- **Responsable:** el profesional de la salud o consultorio que contrata la Plataforma (“Cliente”).
- **Encargado:** Cristhian Ruiz / CrisDev, RFC `[●]`, domicilio `[●]`.

El Cliente es responsable del tratamiento de los datos personales de sus pacientes. CrisDev trata esos datos únicamente como encargado, conforme a las instrucciones del Cliente y a este DPA.

## 2. Objeto y duración

CrisDev presta servicios de hosting, panel clínico, agenda, expedientes, respaldos, soporte y mantenimiento. El tratamiento dura mientras el servicio esté activo y los plazos de devolución/borrado aplicables.

## 3. Categorías de datos y titulares

| Categoría | Ejemplos | Titulares |
|---|---|---|
| Identificación | Nombre, edad, sexo, contacto | Pacientes |
| Datos sensibles de salud | Motivo de consulta, notas, expedientes, evaluaciones, adjuntos | Pacientes |
| Datos administrativos | Citas, pagos, reportes | Pacientes/Cliente |
| Datos de cuenta | Nombre, correo, credenciales, logs | Profesional/personal autorizado |
| Datos fiscales | RFC, razón social, CFDI | Cliente |

## 4. Finalidades e instrucciones

CrisDev tratará los datos para:
- Alojar y operar la Plataforma.
- Guardar y restaurar respaldos.
- Dar soporte técnico y mantener la seguridad.
- Cumplir obligaciones legales y de facturación.
- Prevenir fraude e incidentes.

No usará datos de pacientes para fines propios, publicidad, perfilamiento ni venta. No los transferirá salvo a los subprocesadores listados o por obligación legal.

## 5. Obligaciones del encargado

- Tratar solo conforme a instrucciones documentadas.
- Mantener confidencialidad, incluso después de terminar.
- Implementar las medidas del Anexo II.
- Asistir al responsable en ARCO, evaluaciones de impacto y consultas.
- Notificar brechas sin dilación (objetivo: 24–48 h) y colaborar en la investigación.
- No subcontratar sin autorización; informar cambios de subprocesadores.
- Devolver o borrar datos al terminar, conforme al art. 8.
- Permitir auditorías razonables (remotas, anuales, con confidencialidad).

## 6. Obligaciones del responsable

- Obtener consentimiento expreso y por escrito para datos sensibles.
- Informar a los pacientes su aviso de privacidad.
- Mantener credenciales seguras y autorizar solo al personal necesario.
- Verificar la licitud de los datos y el uso de la Plataforma.
- Atender ARCO de sus pacientes; CrisDev apoya como encargado.
- Cumplir NOM-004-SSA3-2012 y demás normas aplicables.

## 7. Subprocesadores

| Subprocesador | Servicio | Ubicación | Datos |
|---|---|---|---|
| Hetzner Online GmbH | VPS, respaldos | Alemania | Plataforma, bases de datos, adjuntos cifrados |
| Cloudflare, Inc. | DNS, CDN, R2 (respaldos) | EE. UU. | Tráfico, DNS, respaldos cifrados |
| Resend, Inc. | Correo transaccional | EE. UU. | Correo, contenido del correo |
| `[●]` | Facturación/PAC | México | Datos fiscales |

El Cliente autoriza estos subprocesadores al firmar. CrisDev avisará cambios con 30 días para que el Cliente pueda oponerse; si se opone, podrá terminar el servicio sin penalización.

## 8. Devolución y borrado

Al terminar:
- CrisDev entrega exportación CSV de pacientes/notas y adjuntos por solicitud en un plazo de 5–10 días hábiles.
- CrisDev elimina datos activos en 30 días y respaldos en 30 días adicionales, salvo obligación legal de conservar.
- El Cliente puede solicitar borrado anticipado por escrito, sujeto a obligaciones legales (NOM-004: 5 años).

## 9. Brechas de seguridad

CrisDev notificará al Cliente sin dilación (objetivo 24–48 h) tras confirmar una brecha que afecte datos del Cliente, con:
- Naturaleza del incidente y datos afectados.
- Medidas de contención y mitigación.
- Recomendaciones para la notificación a titulares/autoridades.
- Punto de contacto.

## 10. Auditoría

El Cliente puede auditar el cumplimiento una vez al año, con 30 días de aviso, en horario laboral, sin acceder a datos de otros clientes y firmando confidencialidad. CrisDev puede aportar certificaciones, cuestionarios o evidencia documental.

## 11. Responsabilidad

Cada parte responde por sus obligaciones. CrisDev no responde por decisiones clínicas, contenido del Cliente, falta de consentimiento o uso indebido de credenciales. La responsabilidad de CrisDev se limita a los fees de los 12 meses anteriores, salvo dolo o negligencia grave.

## 12. Ley aplicable

LFPDPPP vigente (DOF 20-mar-2025, reforma 14-nov-2025), su Reglamento, NOM-004-SSA3-2012 y demás normativa aplicable. Jurisdicción: `[●]`.

## Anexo I — Detalle de datos

- Datos de pacientes: identificación, contacto, salud, notas, adjuntos.
- Datos del profesional: cuenta, credenciales, logs.
- Datos de facturación: RFC, CFDI.

## Anexo II — Medidas de seguridad

- TLS en tránsito.
- Cifrado de adjuntos AES-256-GCM.
- Base de datos aislada por consultorio.
- Control de acceso y mínimo privilegio.
- Hash de contraseñas; recomendación de 2FA.
- Respaldos diarios cifrados, retención 30 días, RPO 24 h, RTO 8 h.
- Registro de accesos y monitoreo.
- Procedimiento de incidentes y brechas.
- Borrado seguro al terminar.

## Anexo III — Subprocesadores

Ver tabla del art. 7. Ubicaciones y finalidades pueden actualizarse con aviso.

> **Firma:** Responsable `[●]` · Encargado `[●]` · Fecha `[●]`.
