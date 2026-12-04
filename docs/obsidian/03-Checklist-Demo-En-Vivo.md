---
title: "Checklist de Demo en Vivo — Entrevista Técnica HDS"
tags:
  - proyecto/hds-technology
  - entrevista
  - demo
fecha: 2026-11-16
---

# Checklist de Demo en Vivo (`hds.cx` vs. Rediseño Astro)

> [!tip] Preparación antes de entrar a la llamada / entrevista
> Tener la pantalla dividida o dos pestañas ordenadas para alternar sin fricción entre el **diagnóstico del sitio real** y la **solución ejecutada**.

## 1. Pestañas y Recursos a Tener Abiertos
1. **Pestaña 1:** Sitio en producción actual `https://hds.cx/` (con DevTools → *Network* y *Elements* listos).
2. **Pestaña 2:** Nuevo proyecto corriendo en local (`npm run preview`) o deploy en Vercel/Cloudflare (`http://localhost:4321/es/`).
3. **Pestaña 3:** Reporte HTML comparativo `lighthouse-antes.html` vs. `lighthouse-despues.report.html`.
4. **Pestaña 4:** Obsidian en Modo Lectura con `01-Resumen-Ejecutivo-Entrevista.md`.

---

## 2. Secuencia de Demostración en Vivo (Step-by-Step)

### Paso A — Mostrar el Bloqueo de Indexación en `hds.cx` (45 seg)
- Abrir `view-source:https://hds.cx/` o DevTools → `<head>` y señalar:
  - `<meta name="robots" content="noindex, nofollow">`
  - `<title>Hds</title>` sin `<meta name="description">`.
- Mostrar `https://hds.cx/sitemap.xml` devolviendo **404** tras redirigir a `/wp-sitemap.xml`.
- Cambiar a la **Pestaña 2** (`view-source` o Elements del rediseño) y mostrar:
  - `<meta name="robots" content="index, follow, ...">`
  - `<link rel="canonical">`, `hreflang` (`es`, `en`, `pt`, `x-default`), Open Graph y JSON-LD (`Organization`, `Service`, `BreadcrumbList`).
  - `/sitemap-index.xml` y `/robots.txt` limpios.

### Paso B — Mostrar el Primer Render y el Contraste (45 seg)
- En `https://hds.cx/` mostrar:
  - La sección residual `pricing Simple and flexible $99/mo` en la home.
  - El menú desplegable de *Servicios* (solo 3 de 10 servicios).
  - En el HTML inicial, los contadores en `0`.
- En el **rediseño**:
  - Mostrar que los contadores (`12+`, `50`, `8`, `10M USD`, `8`, `40`) y el `<h1>` están en el DOM desde el primer byte sin esperar scroll y animan con `easeOutExpo` + `tabular-nums` sin Layout Shift.
  - Mostrar el Hero con póster AVIF prioritario + video real hidratado en `requestIdleCallback`, los tickers diagonales en GPU y el carrusel de 28 logos reales en `ClientsMarquee.astro`.
  - Abrir el menú **Servicios** con teclado (`Tab` + `Enter` + `Escape`) mostrando los **10 servicios** con contraste alto y entrar a `/es/services/robotica-industrial/` o `/es/services/metrologia/`.

### Paso C — Selector Multi-idioma y Rutas Reales (30 seg)
- Desde `/es/services/robotica-industrial/`, hacer clic en **`EN`** → navega automáticamente a `/en/services/robotics/` y luego **`PT`** → `/pt/services/robotica/`.
- Destacar que cada ficha tiene su propia URL indexable, `hreflang` cruzado y diagrama SVG técnico dedicado.

### Paso D — Evidencia Cuantitativa (Lighthouse + Código) (60 seg)
- Mostrar el antes vs. después: de **4.88 MB / 151 requests / LCP 20.3 s / Performance 54** en `hds.cx` a **1,065 KiB (incl. video) / LCP 0.9 s (Móvil) y 0.5 s (Desktop) / Performance 100 (Móvil y Desktop) / CLS = 0** en el rediseño.
- Mostrar `src/content.config.ts`, `OptimizedPicture.astro` y `HeroCanvas.astro` para evidenciar cómo se integraron assets multimedia reales (AVIF/WebP + WebM/MP4 diferido) sin bloquear el LCP ni hidratar JS innecesario.

---

## 3. Comandos Rápidos para Levantar la Demo Local

```bash
cd hds-technology-redesign
npm run build
npm run preview
```

- URL principal: `http://localhost:4321/es/`
- Sitemap generado: `http://localhost:4321/sitemap-index.xml`
- Prueba de accesibilidad con teclado: usar únicamente `Tab`, `Shift+Tab`, `Enter` y `Escape` sobre Header, Dropdown de 10 servicios y `ContactForm.tsx`.
