# Plan de Analítica — CrisDev

> Objetivo: medir qué mueve la conversión sin invadir la privacidad de los visitantes.
> Herramienta recomendada: **Umami** (cloud o self-hosted) o **Plausible**. Cloudflare Web Analytics sirve para tráfico, pero no para eventos personalizados.

## 1. Instalación

1. Crear un sitio en Umami y obtener el `website-id`.
2. Añadir el script en `index.html` y `comparativa-doctoralia.html` antes de `</head>`:

```html
<script defer src="https://cloud.umami.is/script.js" data-website-id="[WEBSITE_ID]"></script>
```

3. Si se usa Plausible, cargar su script y el helper `window.plausible`.
4. Actualizar el aviso de privacidad (analítica privacy-friendly, sin cookies de seguimiento).

## 2. Eventos

| Evento | Disparador | Propiedades |
|---|---|---|
| `whatsapp_click` | Clic en cualquier enlace `wa.me` | `href` (recortado) |
| `demo_click` | Clic a `demo.cristhianruiz.dev` | `href` |
| `calculator_view` | Primera carga de la calculadora | `package`, `expense` |
| `calculator_preset` | Clic en preset | `value`, `package` |
| `calculator_package` | Cambio de paquete | `package` |
| `calculator_cta` | Clic en CTA de la calculadora | `package`, `expense` |
| `faq_filter` | Clic en filtro de FAQ | `filter` |
| `video_play` | Inicio del video | `video` |
| `video_75` | 75% del video | `video` |

La calculadora ya dispara `crisdev:calculator`; `js/terminal-effects.js` lo reenvía a Umami/Plausible si existen.

## 3. KPIs

- Visitas a `#pricing` / visitas totales.
- Interacción con la calculadora / visitas.
- Clics a WhatsApp / visitas.
- Clics a demo / visitas.
- Interés por paquete (02 vs 03).
- Móvil vs desktop.
- Preguntas FAQ más abiertas/filtradas.
- Tiempo hasta el primer CTA.

## 4. Rutina

- Revisar semanalmente; anotar hipótesis.
- No hacer A/B testing con menos de ~200 visitas por variante.
- Medir 2 semanas de baseline antes de cambiar copy.
- Cruzar con WhatsApp: preguntar “¿cómo nos encontraste?” al primer contacto.

## 5. Privacidad

- Sin cookies de seguimiento ni datos personales.
- No enviar correos, teléfonos, nombres ni datos clínicos a la analítica.
- Si se usa una herramienta con cookies, añadir banner de consentimiento y actualizar el aviso.
