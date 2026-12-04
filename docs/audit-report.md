# Auditoría Técnica Integral — `https://hds.cx/` (HDS Technology S.R.L.)

**Fecha de auditoría:** 2026-11-16  
**Sitio auditado:** `https://hds.cx/` (y rutas `/empresa/`, `/servicios/`, `/novedades/`, `/contacto/`, `/en/home-en/`, `/pt/home-pg/`)  
**Herramientas utilizadas:** `curl` (inspección HTTP/HTML/Sitemap/Robots), Google Lighthouse v13.6.0 (CLI headless Mobile & Desktop), análisis estructural DOM/CSS.

---

## 1. Resumen Ejecutivo de Hallazgos Críticos

| Categoría | Estado Actual (`hds.cx`) | Impacto en Negocio / SEO / UX | Severidad |
| :--- | :--- | :--- | :--- |
| **Indexación Google** | `<meta name="robots" content="noindex, nofollow">` en **todas** las páginas | `site:hds.cx` devuelve **0 resultados**; invisibilidad orgánica total | **Crítica** |
| **Sitemap XML** | `/sitemap.xml` redirige `301` → `/wp-sitemap.xml` que responde **HTTP 404** | Los motores de búsqueda no pueden descubrir rutas ni versiones `en`/`pt` | **Crítica** |
| **Performance Móvil** | Lighthouse **54/100**, LCP **20.3 s**, FCP **11.9 s**, **4.88 MB** en **151 requests** | Rebote elevado en conexiones móviles de planta o ejecutivas | **Crítica** |
| **SEO Técnico** | Lighthouse **54/100**; sin `<meta name="description">`, sin Open Graph, sin JSON-LD | Snippets vacíos, sin Rich Results ni entidad corporativa B2B | **Alta** |
| **Render y Animaciones** | Contadores SSR en `0` (`data-to-value`), títulos ocultos con scroll-reveal, sección `pricing $99/mo` residual | Pérdida de credibilidad técnica y bloqueo de contenido above-the-fold | **Alta** |
| **Arquitectura y Menú** | El menú *Servicios* muestra **3 de 10** capacidades; `/servicios/` sin `hreflang="en"` | 7 servicios clave (Robótica, PLC, Fluke, CAD, etc.) quedan ocultos en navegación | **Alta** |
| **Accesibilidad** | Lighthouse **91 (Móvil) / 86 (PC)**; contraste insuficiente (`2.77:1` y `3.42:1`), logos sin `alt`, enlaces sin nombre | Barreras WCAG 2.1 AA para lectores de pantalla y navegación por teclado | **Media-Alta** |

---

## 2. Indexación, Rastreo y SEO Internacional

### 2.1 Bloqueo Total de Indexación
- **Cabeceras HTTP (`curl -sI https://hds.cx/`):**
  - Servidor: `Apache` sobre `HTTP/1.1` (sin HTTP/2 ni HTTP/3 activos en la medición).
  - `Cache-Control: no-cache, no-store, must-revalidate`, `Pragma: no-cache`, `Expires: 0` (la página HTML principal se sirve sin caché de borde ni navegador, elevando el TTFB a `~600 ms`).
  - `X-Robots-Tag`: ausente en cabeceras HTTP.
- **`robots.txt` (`https://hds.cx/robots.txt`):**
  - Permite el rastreo general (`User-agent: *`), pero contiene reglas residuales de **WooCommerce** (`Disallow: /*?add-to-cart=`, `Disallow: /wp-content/uploads/woocommerce_uploads/`) pese a que el sitio es un showcase corporativo B2B y **no** un e-commerce.
  - **No declara** ninguna directiva `Sitemap:`.
- **Etiqueta `<meta name="robots">`:**
  - Todas las URLs inspeccionadas (`/`, `/empresa/`, `/servicios/`, `/novedades/`, `/contacto/`, `/en/home-en/`, `/pt/home-pg/`) inyectan:
    ```html
    <meta name="robots" content="noindex, nofollow" />
    ```
  - Esta única directiva (activada en WordPress mediante *"Disuadir a los motores de búsqueda de indexar este sitio"*) explica de raíz por qué `site:hds.cx` arroja **0 páginas indexadas**.
- **Sitemaps rotos:**
  - `GET /sitemap.xml` → `301 Moved Permanently` → `/wp-sitemap.xml` → **HTTP 404 Not Found**.
  - `GET /sitemap_index.xml` → **HTTP 404 Not Found**.

### 2.2 Metadatos, Encabezados, Open Graph y Schema.org
- **`<title>` pobres o genéricos:** La home en los 3 idiomas (`/`, `/en/home-en/`, `/pt/home-pg/`) utiliza únicamente `<title>Hds</title>` (3 caracteres, sin palabras clave ni propuesta de valor).
- **`<meta name="description">`:** **Ausente** en todas las rutas inspeccionadas (auditoría `meta-description` reprobada en Lighthouse).
- **Open Graph (`og:*`) y Twitter Cards:** **Ausentes**; al compartir enlaces en LinkedIn o WhatsApp no hay imagen, título enriquecido ni descripción.
- **Datos estructurados JSON-LD (`application/ld+json`):** **0 bloques** en todo el sitio (sin `Organization`, `Service`, `BreadcrumbList` ni `Article`).
- **`hreflang` incompleto y slugs inconsistentes:**
  - La home mezcla `/`, `/en/home-en/` y `/pt/home-pg/` (error tipográfico `pg` en lugar de `pt`).
  - `/novedades/` enlaza a `/en/new-features/` (traducción literal de "novedades" como "new features" en lugar de `news`).
  - `/servicios/` solo declara `hreflang="es"` y `hreflang="pt"` (`/pt/servicos/`), **omitiendo por completo `hreflang="en"`** pese a que `/en/services/` responde HTTP 200.
  - No existe `hreflang="x-default"` en ninguna página.
- **Jerarquía de encabezados (`<h1>`–`<h5>`):**
  - En `/empresa/`, `/servicios/`, `/novedades/` y `/contacto/` **no existe ningún `<h1>`** en el HTML renderizado (saltan directo a `<h2>`).
  - En `/` existe un placeholder sin eliminar de la plantilla WordPress *Neuros*:
    ```text
    <h2>pricingSimple and flexible.Only pay for what you use.</h2>
    ```
    junto con bloques `Basic (Free)` y `Premium ($99/mo)` completamente ajenos al negocio de ingeniería industrial.
  - En `/` aparece un espacio tipográfico erróneo antes de dos puntos: `"Alianzas de alto impacto que aportan :"`.
  - Lighthouse reporta fallo `heading-order` por saltar de `<h2>`/`<h3>` directamente a `<h5>` (`<h5 class="icon-box-title">Desarrollo Técnico</h5>`).

---

## 3. Rendimiento y Core Web Vitals (Medición Real Lighthouse v13.6.0)

Resultados obtenidos sobre `https://hds.cx/` el `2026-11-16`:

| Métrica / Categoría | Móvil (Moto G Power / 4G) | Desktop (1350×940) | Umbral Objetivo |
| :--- | :---: | :---: | :---: |
| **Performance Score** | **54 / 100** | **56 / 100** | **98 – 100** |
| **Accessibility Score** | **91 / 100** | **86 / 100** | **100** |
| **Best Practices Score** | **96 / 100** | **100 / 100** | **100** |
| **SEO Score** | **54 / 100** | **54 / 100** | **100** |
| **First Contentful Paint (FCP)** | **11.9 s** | **4.1 s** | `< 1.0 s` |
| **Largest Contentful Paint (LCP)** | **20.3 s** | **6.8 s** | `< 1.8 s` |
| **Total Blocking Time (TBT)** | **120 ms** | **0 ms** | `< 50 ms` |
| **Cumulative Layout Shift (CLS)** | **0.003** | **0.004** | `0.000` |
| **Speed Index** | **15.7 s** | **6.5 s** | `< 2.0 s` |
| **Time to Interactive (TTI)** | **20.4 s** | **6.8 s** | `< 2.0 s` |
| **Peso Total de Red** | **4,881 KiB (~4.8 MB)** | **4,971 KiB (~4.9 MB)** | `< 350 KiB` |
| **Cantidad de Requests** | **151 requests** | **150 requests** | `< 20 requests` |

### Cuellos de Botella Técnicos Identificados
1. **Cascada extrema de CSS/JS bloqueantes (9,680 ms de ahorro estimado en móvil):**
   - El HTML de la home (`545 KB` sin comprimir) referencia **62 etiquetas `<script>`** y **55 hojas de estilo `<link rel="stylesheet">`** provenientes de Elementor, Neuros Theme, MaxMegaMenu, WPForms y plugins auxiliares.
   - `458 KiB` de CSS no utilizado (`unused-css-rules`) y `124 KiB` de JS no utilizado (`unused-javascript`).
2. **Protocolo HTTP/1.1 sin multiplexación:**
   - Lighthouse estima **7,400 ms de penalización** en móvil (`modern-http-insight`) debido a servir ~150 recursos sobre HTTP/1.1.
3. **Fuentes sin `preload` ni `font-display: swap` óptimo:**
   - Múltiples hojas CSS de Google Fonts alojadas localmente (`roboto.css`, `robotoslab.css`, `manrope.css`, `lato.css`) sin precarga en `<head>`, agregando `520 ms` de latencia de render de texto.
4. **Hero y Scroll-Reveal que bloquean la percepción inicial:**
   - El fondo del Hero (`abstract-blue-glassy-3d.jpg`) es una imagen genérica pesada cargada desde CSS (`post-20644.css`), retrasando el LCP hasta **20.3 s** en móvil.
   - Los contadores de impacto en el DOM inicial renderizan **`0`** (`Proyectos finalizados con éxito: 0+`, `Empleados especializados: 0`, `Áreas clave: 0`, `Millones de dólares: 0`, `Proyectos integrales 2025: 0`, `Aliados estratégicos: 0`), dependiendo de JavaScript de Elementor (`data-to-value="100"`, `50`, `8`, `10`, `8`, `40`) y eventos de scroll para mostrarse.

---

## 4. Accesibilidad, UX y Arquitectura de Información

### 4.1 Fallos de Accesibilidad (WCAG 2.1)
- **Contraste insuficiente (`color-contrast`):**
  - En el formulario de contacto (`WPForms`), los placeholders flotantes (`<span class="floating-placeholder">`) usan `#9b9b9b` sobre `#ffffff`, dando un ratio de **2.77:1** (mínimo requerido `4.5:1`).
  - En el footer, el enlace `"Concepto Agencia"` usa `#1693d2` sobre `#ffffff` en `11px` (**3.42:1**, reprobado).
  - En navegación, el menú desplegable oscuro con fondo semitransparente reduce la legibilidad sobre secciones claras/oscuras.
- **Imágenes y logos de clientes sin texto alternativo:**
  - Los **27 logotipos de clientes** en la home (Stellantis, Mercedes-Benz, Toyota, Volkswagen, Nissan, Renault, Ford, Iveco, Peugeot, Citroën, Coca-Cola, Holcim, Magneti Marelli, Gestamp, Nucleoeléctrica Argentina, etc.) tienen `alt=""`, ocultando la prueba social a lectores de pantalla y buscadores.
  - Las banderas de idioma usan `<img>` Base64 de `16×11px` (reportadas por `image-size-responsive` por baja resolución) sin etiqueta textual visible.
- **Enlaces y botones sin nombre accesible (`link-name`, `button-name`):**
  - El logo principal (`<a class="wpr-logo-url" aria-label="" href="https://hds.cx/">`) tiene `aria-label` vacío.
  - Botones de slider/menú en Desktop carecen de nombre accesible.
- **Ausencia de landmark `<main>` (`landmark-one-main`):** El documento no envuelve el contenido principal en `<main>`.
- **Texto de enlace no descriptivo (`link-text`):** Enlace `"Más información"` apuntando a `/servicios/`.

### 4.2 Arquitectura de Contenidos Incompleta
1. **Menú de Servicios (3 de 10):** El dropdown del header solo enlaza *Metrología*, *Seguridad e Higiene* y *Logística*, ocultando las otras **7 capacidades** que figuran en `/servicios/`:
   - *Instalaciones y montaje de servicios industriales*
   - *Diseño y simulaciones* (AutoCAD®, Process Simulator, Catia)
   - *Programación y Automatismo*
   - *Construcciones e Integraciones Mecánicas* (2D/3D)
   - *Programación de PLC* (Offline, en planta y migraciones)
   - *Robótica* (Robcad, trayectorias y celdas robotizadas)
   - *Certificación de redes, aislación y puesta a tierra* (Fluke Networks)
2. **Páginas dedicadas inexistentes para 7 de los 10 servicios:** Solo `/metrologia/`, `/seguridad-higiene/` y `/logistica/` tienen URL propia; el resto vive comprimido en tarjetas estáticas de `/servicios/` con alturas desiguales.
3. **Blog `/novedades/` con solo 2 artículos y grilla desbalanceada:** Contiene únicamente 2 notas (*Almacenes Inteligentes*, ene 2026; *Metrología de Alta Precisión*, dic 2025), dejando una columna vacía en grillas de 3 columnas y reutilizando las mismas imágenes en múltiples secciones.
4. **Ausencia de Casos de Estudio:** Pese a declarar `100+` proyectos finalizados (`8` proyectos integrales en 2025) y trabajar con terminales automotrices Tier-1, no existe ninguna sección de *Portfolio / Casos de Estudio* con evidencia técnica, arquitectura ni métricas.

---

## 5. Plan de Remediación Ejecutado en la Nueva Versión

Para resolver el 100% de los hallazgos integrando los assets reales de `https://hds.cx/` sin sacrificar los Core Web Vitals ni depender de WordPress:
1. **Stack Astro + TypeScript + Tailwind CSS v4:** HTML estático inmediato (`0 KB` de JS de framework en rutas informativas), islas React hidratadas únicamente para el formulario de contacto (`ContactForm.tsx`), fuentes `.woff2` locales preloaded y compresión HTML.
2. **SEO Técnico e Internacionalización Real:** Rutas limpias `/es/`, `/en/`, `/pt/` con `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">`, `sitemap-index.xml`, `robots.txt` limpio, `hreflang` completo (`es`, `en`, `pt`, `x-default`), `canonical`, Open Graph y JSON-LD (`Organization`, `Service`, `Article`, `BreadcrumbList`). Se eliminó por completo la sección residual `pricing Simple and flexible / $99/mo` de la plantilla Neuros.
3. **Extracción y Optimización Multimedia Real (AVIF / WebP / WebM / MP4):**
   - **Logo oficial y 28 logotipos de clientes:** Extraídos de `/wp-content/uploads/` (Stellantis, Peugeot, Prestige Auto | Mercedes-Benz, Mercedes-Benz, Roggio, Maxion Montich, Maxion, Coca-Cola, Nucleoeléctrica Argentina S.A., Toyota, Volkswagen, Nissan, Renault, Ford, Iveco, Citroën, FCA, General Motors, Magneti Marelli, Gestamp, Lear, Metalsa, Aethra, Holcim, International, Cliba, Cotac, Gobierno de Córdoba), normalizados a `160×90` en AVIF y WebP e integrados en `ClientsMarquee.astro` con tratamiento uniforme en modo oscuro (`invert grayscale opacity-70 hover:grayscale-0 hover:opacity-100`).
   - **Video del Hero (`Video-prueba-home-1.mp4`) sin penalización de LCP:** Transcodificado sin pista de audio a `960×540` (`hds-hero.webm` 867 KiB y `hds-hero.mp4` 707 KiB) e hidratado de forma diferida tras `window.load` + `requestIdleCallback` (omitido bajo `prefers-reduced-motion` o modo ahorro de datos). El primer paint utiliza un póster estático prioritario en AVIF (`hero-poster-sm.avif` 21 KiB / `hero-poster.avif` 44 KiB, `fetchpriority="high"`).
   - **Fotografías reales sin duplicación cruzada + Diagramas SVG:** Cada servicio (10 áreas), pilar de valor, página corporativa (`/company/`), sección `/ Soluciones /` (`abstract-blue-glassy-3d` + `ENFOQUE-INTEGRAL`) y artículo de `/news/` recibió fotografías originales únicas optimizadas en AVIF/WebP con `width`/`height` explícitos (`CLS = 0`), combinadas con los esquemáticos técnicos SVG. Se eliminó la duplicación de `hds-220.webp` entre `/empresa/` y `/novedades/`.
4. **Contadores SEO-Safe y Dinamismo en GPU:** `MetricsStrip.astro` renderiza los valores reales finales desde el SSR HTML (`12+`, `50`, `8`, `10M USD`, `8`, `40`) y anima en cliente con `IntersectionObserver` + `requestAnimationFrame` (`easeOutExpo`, ~1.4s, `tabular-nums`), junto a dos tickers diagonales superpuestos en GPU (`translate3d`), spotlight sutil por cursor y animaciones de entrada progresivas estrictamente debajo del pliegue (el Hero nunca arranca en `opacity: 0`).

---

## 6. Comparativa Medida: Antes (`hds.cx`) vs. Después (Rediseño Astro 7 con Assets Reales)

Mediciones ejecutadas con **Google Lighthouse v13.6.0** sobre `https://hds.cx/` (Antes) vs. `dist/es/` compilado con imágenes AVIF/WebP, video diferido, 28 logos reales y contadores/animaciones (Después):

| Métrica / Indicador | Antes — Móvil (`hds.cx`) | Después — Móvil (`/es/`) | Antes — Desktop (`hds.cx`) | Después — Desktop (`/es/`) |
| :--- | :---: | :---: | :---: | :---: |
| **Performance** | **54 / 100** | **100 / 100** | **56 / 100** | **100 / 100** |
| **Accessibility** | **91 / 100** | **100 / 100** | **86 / 100** | **100 / 100** |
| **Best Practices** | **96 / 100** | **100 / 100** | **100 / 100** | **100 / 100** |
| **SEO** | **54 / 100** | **100 / 100** | **54 / 100** | **100 / 100** |
| **First Contentful Paint (FCP)** | `11.9 s` | `0.9 s` | `4.1 s` | `0.2 s` |
| **Largest Contentful Paint (LCP)** | `20.3 s` | `0.9 s` | `6.8 s` | `0.5 s` |
| **Total Blocking Time (TBT)** | `120 ms` | `20 ms` | `0 ms` | `0 ms` |
| **Cumulative Layout Shift (CLS)** | `0.003` | `0` | `0.004` | `0` |
| **Speed Index** | `15.7 s` | `0.9 s` | `6.5 s` | `0.3 s` |
| **Time to Interactive (TTI)** | `20.4 s` | `1.0 s` | `6.8 s` | `0.5 s` |
| **Peso Total de Red** | `4,881 KiB` | `1,065 KiB` (`-78.2%` incl. video) | `4,971 KiB` | `1,233 KiB` (`-75.2%` incl. video) |
| **Requests Totales** | `151` | `13` (`-91.4%`) | `150` | `13` (`-91.3%`) |
| **Páginas en Sitemap / Indexables** | `0` (`noindex` + `404`) | `70` (`index, follow`) | `0` (`noindex` + `404`) | `70` (`index, follow`) |

### Validación adicional de Isla Interactiva (`/es/contact/`)
- **Móvil con React Island (`ContactForm.tsx`):** Performance **100**, Accessibility **100**, Best Practices **100**, SEO **100**, LCP **0.9 s**, TBT **0 ms**, CLS **0**, Peso total **395 KiB** (9 requests).

