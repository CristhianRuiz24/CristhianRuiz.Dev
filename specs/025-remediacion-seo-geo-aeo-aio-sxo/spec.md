# Especificación — Feature 025: Remediación Integral SEO, GEO, AEO, AIO y SXO (`v5.5.0`)

**Estado:** ✅ Completada y Validada  
**Fecha:** 2026-12-02  
**Referencia:** Constitución del Proyecto (`docs/constitution.md`), Auditoría Integral SEO/GEO/AEO/AIO/SXO (2026-12-02).

---

## 1. Contexto y Diagnóstico

La auditoría de solo lectura realizada sobre el repositorio local y la instancia en producción (`https://cristhianruiz.dev`) detectó brechas críticas y medias distribuidas en cinco pilares:

1. **SEO Técnico y de Borde:**
   - `https://www.cristhianruiz.dev/` responde `HTTP/2 522` (timeout de origen) por falta de redirección `301` hacia el dominio apex (`https://cristhianruiz.dev/`).
   - No existe `404.html`, provocando *Soft-404* global (`HTTP/2 200` sirviendo `index.html` en cualquier ruta inexistente).
   - Múltiples enlaces internos apuntan a `index.html`, `comparativa-doctoralia.html` y `aviso-de-privacidad.html`, generando redirecciones `HTTP 308` innecesarias hacia las URLs canónicas sin extensión.
   - Metadatos Twitter usan `property="twitter:..."` en lugar de `name="twitter:..."`, falta `og:locale`, `og:site_name`, `hreflang`, `og:image:alt` en subpáginas, y `aviso-de-privacidad.html` aún menciona un formulario de contacto retirado en Feature 008.
2. **GEO (Generative Engine Optimization):**
   - Contradicción numérica en el acumulado a 3 años del Paquete 03 (*Consultorio Inteligente*): `comparativa-doctoralia.html` reporta `$20,870 MXN` (`$5,900` setup + 3 anualidades de `$4,990`), mientras `js/modules/savings-calculator.js` reporta `$15,880 MXN` (omitiendo la anualidad del Año 1), haciendo parecer que *Web + Plataforma* cuesta menos que *Solo Plataforma* (`$19,864 MXN`). Además, en `comparativa-doctoralia.html`, el ahorro de `$64,450 MXN` frente a `$85,320` corresponde al Plan VIP, no al Plan Plus.
   - Ausencia de metadatos geográficos (`geo.region`, `geo.placename`, `geo.position`, `ICBM`) y de `GeoCoordinates` en `ProfessionalService`.
3. **AEO (Answer Engine Optimization):**
   - Desincronización entre `FAQPage` JSON-LD y los acordeones `<details class="faq-item">` visibles: `index.html` tiene 16 preguntas en JSON-LD y 15 en el DOM; `comparativa-doctoralia.html` tiene 3 preguntas distintas en JSON-LD respecto al DOM.
   - `hasOfferCatalog` en `index.html` omite la cuota recurrente de `$499 MXN/mes` (`UnitPriceSpecification`) en los Paquetes 02 y 03.
   - `aviso-de-privacidad.html` carece de Schema.org (`WebPage` + `BreadcrumbList`).
4. **AIO / LLMO:**
   - `/llms-full.txt` responde `HTTP 200` sirviendo el HTML de `index.html` (Soft-404) por no existir el archivo.
   - `llms.txt` omite el enlace a `/comparativa-doctoralia`, enlaza `.html` y muestra la cifra de 3 años desalineada con el nuevo estándar anual (`$4,800` / `$16,870` / `$20,870`).
   - El HTML estático inicial de `#savings-calculator` en `index.html` mezcla el preset `Doctoralia Starter` (`pkg3`) con la píldora `pkg1` activa y el copy del banner de `pkg3`.
5. **SXO (UX, Accesibilidad WCAG 2.1 AA y CWV):**
   - En móvil coexisten dos botones flotantes de WhatsApp superpuestos (`.fab-whatsapp` y `.floating-whatsapp`).
   - Fallos de contraste WCAG 2.1 AA (`< 4.5:1`): píldoras activas en modo oscuro (`#FFFFFF` sobre `#38BDF8` = `2.14:1`), `.footer-copy.text-muted` (`#64748B` sobre `#1A365D` = `2.55:1`), `--text-muted` en dark mode (`3.32:1`–`3.55:1`), `.btn-primary` en dark mode (`4.10:1`), `--color-success` en claro (`3.77:1`) y `.fab-whatsapp` (`#25D366` con blanco = `1.98:1`).
   - Falta `<main id="main-content">` en `index.html`, skip link, estilos `:focus-visible` globales, navegación por flechas en `tablist`/`radiogroup`, `width`/`height` en 4 imágenes, objetivos táctiles `>= 44×44 px` en controles móviles, limpieza de estilos inline en `comparativa-doctoralia.html` y purga de assets/código huérfanos.

---

## 2. Requisitos Funcionales (Notación EARS)

- **RF-1 (SEO Técnico y Borde):** EL SISTEMA proveerá una página `404.html` semántica con `<meta name="robots" content="noindex, nofollow">`, un archivo `_redirects` con redirección `301` de `www.cristhianruiz.dev` hacia el dominio apex, `robots.txt` actualizado con `OAI-SearchBot`, `sitemap.xml` con fecha `2026-12-02`, y enlaces internos 100% libres de extensión `.html` (rutas limpias `/`, `/comparativa-doctoralia`, `/aviso-de-privacidad`). *(Nota operativa: el redirect `301 www → apex` en Cloudflare Dashboard se documentará como paso manual de configuración de DNS/Bulk Redirect si Cloudflare Pages no procesa dominios externos en `_redirects`).*
- **RF-2 (Metadatos Sociales y GEO):** TODAS las páginas públicas (`index.html`, `comparativa-doctoralia.html`, `aviso-de-privacidad.html`) declararán `name="twitter:*"`, `og:locale="es_MX"`, `og:site_name="CrisDev"`, `og:image:alt`, `hreflang="es-MX"` y `hreflang="x-default"`, así como el cuarteto de etiquetas GEO (`geo.region="MX-NLE"`, `geo.placename`, `geo.position`, `ICBM`) y `<link rel="llms-full-txt">`.
- **RF-3 (Paridad AEO / Schema.org 1:1):** EL SISTEMA garantizará paridad exacta 1:1 entre las preguntas de `FAQPage` JSON-LD y los acordeones `<details class="faq-item">` visibles en `index.html` (16/16) y en `comparativa-doctoralia.html` (7/7), modelará las cuotas recurrentes de `$499 MXN/mes` con `UnitPriceSpecification` en `hasOfferCatalog`, añadirá `GeoCoordinates` e `image` de `Person` en `index.html`, actualizará `Article` en `comparativa-doctoralia.html` (`dateModified`, `image`, `mainEntityOfPage`) y dotará de `WebPage` + `BreadcrumbList` a `aviso-de-privacidad.html`.
- **RF-4 (Coherencia Matemática 3 Años):** EL SISTEMA unificará el cálculo de inversión a 3 años bajo anualidades de mantenimiento (`$4,990/año × 3`): `pkg1 = $4,800 MXN`, `pkg2 = $16,870 MXN` (`$1,900 + $4,990 × 3`) y `pkg3 = $20,870 MXN` (`$5,900 + $4,990 × 3`), garantizando `pkg1 < pkg2 < pkg3` y paridad exacta con `comparativa-doctoralia.html`. El estado SSR inicial de `#savings-calculator` en `index.html` corresponderá a `pkg3` (`+$27,730 MXN` frente a Doctoralia Starter `$1,350/mes`).
- **RF-5 (AIO / LLMO):** EL SISTEMA actualizará `llms.txt` con ubicación, canales sociales oficiales, enlaces limpios incluyendo `/comparativa-doctoralia` y `/llms-full.txt` y montos coherentes; además proveerá `/llms-full.txt` en la raíz con el dossier íntegro en Markdown plano.
- **RF-6 (SXO — Botón Flotante Único y Contraste WCAG 2.1 AA):** EL SISTEMA eliminará el botón flotante duplicado `.floating-whatsapp` y sus estilos en `form.css`; ajustará la paleta de claro y oscuro para cumplir contraste WCAG AA (`>= 4.5:1` en textos y botones; `>= 3:1` en iconos gráficos como `.fab-whatsapp` `#128C7E`) en píldoras activas (`var(--text-inverse)`), `.footer-copy`, `--text-muted` en dark mode, `.btn-primary` en dark mode (`#0369A1`), `.pricing-featured-ribbon` y `--color-success` (`#047857`).
- **RF-7 (SXO — Landmarks, Teclado, CLS, Táctil y Limpieza):** EL SISTEMA añadirá `<main id="main-content">` en `index.html` (y `id="main-content"` en subpáginas), enlace `.skip-to-content`, estilos `:focus-visible` globales, navegación por flechas (`ArrowLeft`/`ArrowRight`) en `tablist` y `radiogroup`, dimensiones explícitas `width`/`height` y `loading="lazy"` en imágenes secundarias, controles móviles `>= 44×44 px`, extracción de estilos inline en `comparativa-doctoralia.html` a `comparison.css`, eliminación de código muerto (`initClinicalSuiteTabs`) e imágenes huérfanas (`agenda-clinica-real.png`, `psicolau-web-real.webp`).
- **RF-8 (Actualización Legal y Cache-Busting):** EL SISTEMA actualizará `aviso-de-privacidad.html` eliminando la mención al formulario retirado, incrementará el cache-busting declarativo a `?v=11.0` y la versión del paquete a `5.5.0`, y ampliará las suites de pruebas nativas en `tests/`.

---

## 3. Fuera de Alcance (Out of Scope)

- Modificaciones directas al panel de Cloudflare Dashboard desde terminal (no existen credenciales de API en el repo; se entregarán instrucciones exactas al usuario).
- Creación de nuevas páginas editoriales en `/guias/`.
