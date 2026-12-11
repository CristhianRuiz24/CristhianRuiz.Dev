# Especificación — Feature 028: Refresh editorial con marca CrisDev y alcance en FAQ

**Estado:** ✅ Implementada en local (pendiente commit, deploy y validación visual final)
**Fecha:** 2026-12-10
**Referencia:** `docs/constitution.md`, `AGENTS.md`, feedback del usuario sobre el diseño y la ubicación del alcance de los paquetes.

---

## 1. Contexto y Diagnóstico

La landing acumuló patrones de diseño genéricos: etiquetas en mayúsculas sobre cada sección, títulos centrados con subtítulo y dos o tres tarjetas idénticas, píldoras decorativas, un mockup de navegador con tooltip defensivo, títulos en Title Case y una tarjeta destacada con gradiente. La sección de precios además cargaba la tabla completa de alcance, la tabla de add-ons, el aviso de publicidad y la nota de desarrollo a medida, compitiendo con el precio.

El usuario pidió mover **todo el bloque de qué incluye y qué no incluye** a preguntas frecuentes, y conservar la identidad cromática de CrisDev (azul profundo, azul clínico y grises fríos). Una primera iteración usó papel cálido y verde-teja; se corrigió para volver a la paleta de marca.

---

## 2. Requisitos Funcionales (Notación EARS)

- **RF-1 (Alcance en FAQ):** EL SISTEMA moverá la tabla de alcance, la lista de exclusiones y la tabla de add-ons desde `#pricing` a la sección `#faq`, dejando pricing con tres tarjetas y un enlace a la FAQ.
- **RF-2 (FAQ de paquetes):** LA FAQ incluirá “¿Qué incluye cada paquete y dónde se aloja mi web?” con resumen de 01/02/03, mención única del VPS privado y tabla completa desplegable.
- **RF-3 (FAQ de exclusiones):** LA FAQ incluirá “¿Qué no incluye y qué puedo agregar después?” con exclusiones, regla de cotización y add-ons desplegables.
- **RF-4 (Paleta de marca):** EL SISTEMA usará `#1A365D` como tinta/primario, `#0077B6` como acento, `#F8F9FA` como fondo claro; en oscuro `#0A0F1D`, `#111C35` y `#38BDF8`. No se introducen verdes, ocres ni papeles cálidos ajenos a la marca.
- **RF-5 (Jerarquía editorial):** EL SISTEMA usará Fraunces para títulos y Inter para cuerpo/datos; títulos en sentence case; sin etiquetas Eyebrow en mayúsculas; sin gradientes en tarjetas; bordes de 1 px y sombras casi nulas.
- **RF-6 (Hero real):** EL HERO reemplazará el mockup de navegador con pestañas y tooltip por una captura real del panel clínico, con caption y enlace a la demo.
- **RF-7 (Pricing discreto):** LAS TARJETAS de pricing mostrarán precio final, pago 50/50 en lenguaje llano, hosting/servidor y hasta cinco inclusiones clave; eliminarán la tabla de alcance, add-ons, aviso de publicidad y nota de desarrollo a medida duplicados.
- **RF-8 (Consistencia editorial):** LAS SECCIONES usarán encabezados alineados a la izquierda, columnas con reglas finas en lugar de tarjetas idénticas, y la comparativa y páginas secundarias heredarán la misma tipografía y paleta.
- **RF-9 (Accesibilidad y responsive):** EL SISTEMA mantendrá foco visible, contraste AA, objetivos táctiles, `aria-live` en calculadora, filtros FAQ sin scroll horizontal en 390 px y cero overflow horizontal.
- **RF-10 (Tests y caché):** LAS PRUEBAS validarán 17 FAQs, la presencia del alcance en FAQ, la ausencia de claims de IVA/CFDI y la versión `5.8.0` con `?v=14.0`.

### Requisitos adversariales

- **RF-ADV-1 (Regresión de slop):** UNA PRUEBA/auditoría fallará si reaparecen etiquetas `section-tag` visibles, `text-transform: uppercase` en texto público, gradientes en tarjetas o la tabla de alcance dentro de `#pricing`.
- **RF-ADV-2 (Regresión de marca):** LOS TOKENS de la capa editorial deben conservar los valores de marca (`#1A365D`, `#0077B6`, `#F8F9FA`, `#0A0F1D`, `#111C35`, `#38BDF8`).

---

## 3. Fuera de Alcance

- No se cambian precios, cálculo de ahorro ni comparativa de Doctoralia.
- No se publican los borradores legales.
- No se autoriza commit/push sin confirmación explícita del usuario.
- No se rediseña la plataforma clínica ni la demo.

---

## 4. Criterios de Aceptación

1. `npm test` pasa en verde con 17/17 FAQs y sin claims de IVA/CFDI.
2. Pricing muestra solo tres tarjetas, pago 50/50 y un enlace a la FAQ; no contiene la tabla de alcance ni add-ons.
3. La FAQ contiene el resumen de paquetes, la tabla completa, las exclusiones y los add-ons.
4. La paleta renderizada usa azul marino/azul clínico/gris frío en claro y azul profundo/cian en oscuro.
5. No hay etiquetas Eyebrow en mayúsculas, gradientes en tarjetas ni sombras pesadas.
6. El hero usa una captura real del panel y no un navegador falso.
7. 390 px y 1280 px sin overflow; consola sin errores; calculadora y filtros operativos.
