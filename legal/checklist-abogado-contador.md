# Checklist para abogado y contador

> **BORRADOR.** Completar antes de publicar los documentos legales.

## Datos que debe confirmar CrisDev

- [ ] Nombre legal completo / razón social.
- [ ] RFC y régimen fiscal.
- [ ] Domicilio fiscal completo.
- [ ] Correo y teléfono para temas legales/privacidad.
- [ ] ¿Persona física con actividad empresarial, RESICO u otro?
- [x] **Estado actual: no está dado de alta en SAT y no emite CFDI.** Revisar regularización con contador antes de escalar.
- [ ] PAC / proveedor de facturación (cuando aplique).
- [ ] Certificado de Sello Digital (CSD) vigente (cuando aplique).
- [ ] ¿Aplica retención de IVA/ISR cuando el cliente es persona moral?
- [x] **Precios publicados: finales, sin IVA.** No mostrar “+IVA” ni “IVA incluido”.
- [ ] ¿Cuenta con aviso de privacidad integral y simplificado?
- [ ] ¿Tiene contrato de encargo (DPA) con cada cliente?
- [ ] ¿Tiene consentimientos escritos de pacientes para datos sensibles?
- [ ] ¿Tiene consentimientos de testimonios/casos de estudio?
- [ ] ¿Tiene póliza de responsabilidad civil/cibernética?

## Preguntas para el abogado

1. ¿La nueva LFPDPPP (DOF 20-mar-2025, reforma 14-nov-2025) exige algún cambio adicional al aviso de privacidad, ARCO o transferencias?
2. ¿El aviso de privacidad del SaaS debe ser integral o simplificado, y cómo se relaciona con el aviso de cada profesional?
3. ¿Qué cláusulas debe incluir el DPA para datos de salud (sensibles) y transferencia internacional a Hetzner/Cloudflare/Resend?
4. ¿Cómo se delimita la responsabilidad del profesional (responsable) y de CrisDev (encargado) sin asumir responsabilidad clínica?
5. ¿Qué tan específicos deben ser los claims de NOM-004-SSA3 y NOM-024-SSA3 en la publicidad?
6. ¿La comparativa con Doctoralia cumple LFPPI Art. 386 y LFPC Art. 32? ¿Qué disclaimer falta?
7. ¿El aviso de publicidad y la publicidad sanitaria requieren revisión adicional de COFEPRIS?
8. ¿Qué pasa si un paciente ejerce ARCO ante CrisDev en lugar del profesional?
9. ¿Cómo se maneja una brecha de seguridad y en qué plazo se notifica?
10. ¿Qué jurisdicción y mecanismo de resolución de disputas conviene?

## Preguntas para el contador

1. ¿Es correcto mostrar precios finales sin IVA mientras no esté dado de alta? ¿Qué leyenda conviene al consumidor?
2. Cuando se regularice: ¿cómo facturar el setup y la mensualidad/anualidad? ¿Un CFDI por cada pago?
3. ¿Qué retenciones aplican cuando el cliente es persona moral?
4. ¿Qué régimen conviene (RESICO vs actividad empresarial) para este modelo?
5. ¿Cómo se factura el dominio y los costos de terceros?
6. ¿Qué comprobantes se necesitan para deducir gastos (VPS, Cloudflare, Resend, opencode, Gemini)?
7. ¿Cómo se declaran los ingresos en USD/EUR y el tipo de cambio?
8. ¿Qué obligaciones de facturación y plazos hay si el cliente pide factura después del mes?

## Medidas técnicas que hay que verificar antes de publicar claims

- [ ] Cifrado en tránsito (TLS) en todas las rutas.
- [ ] Cifrado de adjuntos con AES-256-GCM (verificar implementación y gestión de llaves).
- [ ] ¿La base de datos está cifrada en reposo? Si no, no afirmar “cifrado de datos” de forma genérica.
- [ ] Aislamiento por consultorio (base, rol, contenedor).
- [ ] Hash de contraseñas y política de acceso.
- [ ] 2FA para el panel (si no existe, no prometerlo; recomendarlo).
- [ ] Respaldos diarios cifrados y prueba de restauración.
- [ ] Retención de 30 días y borrado al cancelar.
- [ ] Registro de accesos/auditoría.
- [ ] Procedimiento de brecha y contacto de seguridad.
- [ ] Lista de subprocesadores y ubicación de datos.
