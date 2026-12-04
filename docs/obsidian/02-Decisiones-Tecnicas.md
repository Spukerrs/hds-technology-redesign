---
title: "Decisiones Técnicas de Arquitectura — Rediseño HDS Technology"
tags:
  - proyecto/hds-technology
  - arquitectura
  - astro
  - tailwind-v4
  - entrevista
fecha: 2026-11-16
---

# Registro de Decisiones Técnicas (ADR)

> [!abstract] Contexto del Proyecto
> Reconstrucción completa de `https://hds.cx/` sin acceso al backend WordPress, extrayendo y re-procesando en formato de última generación todos los assets reales públicos (logo oficial, 28 logos de clientes, video del Hero y fotografías industriales) combinados con esquemáticos SVG técnicos propios.

---

## ADR-01: Elección de Astro 7 + Islas React sobre SPA Tradicional (Next.js CSR / Vite SPA)

- **Problema:** El sitio original (`WordPress + Elementor + Neuros`) descargaba **62 scripts**, **55 hojas CSS** y **4.88 MB** en 151 requests, produciendo un **LCP de 20.3 s en móvil**, inyectando `<meta name="robots" content="noindex, nofollow">`, dejando `/wp-sitemap.xml` en **404**, conservando texto basura `$99/mo` y ocultando métricas clave con JavaScript (`0` en SSR).
- **Decisión:** Utilizar **Astro** con salida estática (`output: "static"`) y arquitectura de islas (**0 KB de JS** de framework en 67 rutas informativas, hidratando React únicamente en `ContactForm.tsx` mediante `client:load`).
- **Alternativas descartadas:**
  - *React SPA / Next.js cliente pesado:* Inyecta runtime JS (~90–150 KB min+gzip) innecesario para un showcase B2B donde el 95% de las páginas son contenido técnico indexable.
  - *Seguir optimizando WordPress:* Sin acceso al servidor Apache/WordPress ni a plugins pagos, no era posible eliminar la cascada CSS/JS de Elementor ni la configuración `noindex`.
- **Consecuencia:** HTML puro desde el primer byte, `<h1>` y métricas visibles sin hidratación, y compilación estática lista para **Vercel** o **Cloudflare Pages** con HTTP/2–HTTP/3 nativo.

---

## ADR-02: Optimización Multimedia Real (AVIF/WebP + Video Diferido) + Diagramas SVG Técnicos

- **Problema:** La web actual servía el video Hero `Video-prueba-home-1.mp4` sin compresión óptima (2.77 MB con pista de audio AAC inutilizada), cargaba `abstract-blue-glassy-3d.jpg` (218 KB) desde CSS bloqueante, repetía la misma foto (`hds-220.webp`) entre `/empresa/` y `/novedades/` y renderizaba 28 logos oscuros sin `alt`.
- **Decisión:**
  1. **Pipeline `sharp` + `ffmpeg` (AVIF / WebP / WebM / MP4):** Todas las fotografías y los 28 logos de clientes fueron convertidos a **AVIF y WebP** con `<picture>` y `width`/`height` explícitos (`CLS = 0`). Cada sección (`/company/`, `/news/`, los 10 servicios y los 3 pilares) usa fotografías originales únicas, sin duplicación entre `/company/` y `/news/`.
  2. **Hero Video + Póster Prioritario (`HeroCanvas.astro`):** El primer frame del video se extrajo como póster AVIF ultra liviano (`21 KiB` en móvil, `fetchpriority="high"`). El video comprimido sin audio (`hds-hero.webm` 867 KiB / `hds-hero.mp4` 707 KiB, `960×540`) se hidrata únicamente tras `window.load` + `requestIdleCallback` (respetando `prefers-reduced-motion` y `saveData`) para mantener LCP rápido y puntaje **100 Móvil / 100 Desktop**.
  3. **Contadores SEO-Safe (`MetricsStrip.astro`) y Motion en GPU:** Los 6 contadores (`12+`, `50`, `8`, `10M USD`, `8`, `40`) se renderizan con su valor final en SSR HTML y se animan en cliente con `IntersectionObserver` + `requestAnimationFrame` (`easeOutExpo` ~1.4s, `tabular-nums`). El Hero nunca parte en `opacity: 0`; los tickers diagonales (`translate3d`), el spotlight por cursor y las revelaciones bajo el pliegue operan exclusivamente en propiedades de composición GPU.
- **Beneficio en Entrevista:** Demuestra ingeniería multimedia real: conservar la riqueza visual, marca y video auténtico de HDS logrando métricas Lighthouse 99–100/100.

---

## ADR-03: Simulación de CMS Autónomo mediante Content Collections Tipadas (MDX + Zod)

- **Problema:** Sin acceso al backend, todo el catálogo (10 servicios × 3 idiomas, casos de estudio y blog técnico) debía ser mantenible, validado en compilación y fácil de migrar a un CMS headless futuro (Sanity, Strapi o Payload).
- **Decisión:** Modelar `services`, `case-studies` y `news` en `src/content/` con validación estricta en `src/content.config.ts` usando **Zod** y `glob()` loader nativo de Astro.
- **Trazabilidad i18n:** Cada entrada posee un `translationKey` compartido entre `es/`, `en/` y `pt/`. Al renderizar cualquier página de servicio o artículo, el sistema resuelve automáticamente las URLs localizadas exactas para `<link rel="alternate" hreflang="...">` y para el selector `LanguageSwitcher.astro`.
- **Transparencia:** Los 4 casos de estudio del portfolio llevan explícitamente el flag `isSimulated: true` y un aviso visible aclarando que son arquitecturas referenciales basadas en el equipamiento real de HDS.

---

## ADR-04: Fuentes Locales `.woff2` con `preload` y Tailwind CSS v4

- **Problema:** El sitio original cargaba múltiples hojas CSS bloqueantes de Google Fonts sin precarga (`520 ms` de latencia adicional).
- **Decisión:** Alojar únicamente los subconjuntos variables latinos `.woff2` (`Space Grotesk`, `Inter`, `JetBrains Mono`, total `~110 KB`) en `public/fonts/`, precargarlos en `<head>` con `crossorigin`, definir `@font-face` con `font-display: swap` y compilar tokens semánticos oscuros (`#09090B`, `#111116`, `#27272A`, `#2563EB`) directamente en Tailwind CSS v4 (`@tailwindcss/vite`).

---

## ADR-05: Accesibilidad WCAG AA/AAA y Corrección de Contraste en Dropdown

- **Problema:** En `hds.cx`, el dropdown de *Servicios* presentaba texto de bajo contraste sobre fondo oscuro semitransparente y solo mostraba 3 de los 10 servicios; además los logos de clientes tenían `alt=""` y el formulario tenía contraste `2.77:1`.
- **Decisión:**
  - Dropdown opaco (`#111116` con borde `#3F3F46`) mostrando los **10 servicios** con código técnico (`SRV-01` a `SRV-10`), cierre por tecla `Escape` y atributos `aria-expanded` / `aria-controls`.
  - Paleta verificada por contraste (`#FAFAFA` y `#A1A1AA` sobre `#09090B`/`#111116` superan `7:1`; botones `#2563EB` con texto blanco superan `4.5:1`).
  - Selector de idioma textual (`ES | EN | PT`) accesible por teclado en lugar de íconos Base64 diminutos.
