---
title: "Resumen Ejecutivo de Entrevista: Rediseño Integral de hds.cx"
tags:
  - proyecto/hds-technology
  - entrevista
  - seo-tecnico
  - performance
  - astro
  - tailwind-v4
status: completado
fecha: 2026-11-16
url_original: https://hds.cx/
---

# Caso de Estudio: Auditoría y Reconstrucción de `hds.cx` (HDS Technology S.R.L.)

> [!abstract] Objetivo de Ingeniería y Entrevista
> Demostrar **criterio técnico end-to-end**: diagnosticar con evidencia un sitio B2B real con invisibilidad orgánica (`noindex, nofollow`, `/wp-sitemap.xml` en 404, texto basura `$99/mo`), cascada bloqueante de 151 requests y arquitectura incompleta, y reconstruirlo en Astro 7 integrando **sus assets reales (video del Hero, 28 logos de clientes y fotografías de planta) optimizados a nivel de ingeniería** para alcanzar **99/100 en Móvil y 100/100 en Desktop con CLS = 0**.

---

## 1. Diagnóstico Verificado de `https://hds.cx/`

> [!warning] Hallazgos Críticos Medidos en Producción
> - **Bloqueo total en Google (`site:hds.cx` = 0 resultados):** Todas las URLs (`/`, `/empresa/`, `/servicios/`, `/novedades/`, `/contacto/`, `/en/home-en/`, `/pt/home-pg/`) inyectan `<meta name="robots" content="noindex, nofollow" />` y `/sitemap.xml` redirige `301` → `/wp-sitemap.xml` (**HTTP 404**).
> - **Rendimiento móvil crítico:** Lighthouse **54/100**, LCP **20.3 s**, FCP **11.9 s**, **4,881 KiB (~4.8 MB)** descargados en **151 requests** (62 `<script>`, 55 hojas CSS y un video Hero MP4 de 2.77 MB con pista de audio sin comprimir).
> - **Contenido bloqueado, duplicado y placeholders:** Los contadores de impacto arrancan en **`0`** en el HTML inicial, existe un bloque residual de plantilla `pricing Simple and flexible / Basic Free / Premium $99/mo` en la home, espacios antes de dos puntos (`"que aportan :"`) y reutilización de la misma foto (`hds-220.webp`) entre `/empresa/` y `/novedades/`.
> - **Navegación y contraste deficientes:** El menú *Servicios* solo lista **3 de los 10 servicios** reales; los 28 logotipos de clientes carecen de `alt` y el formulario de contacto tiene ratio de contraste **2.77:1** (reprobado WCAG AA).

---

## 2. Arquitectura de la Solución y Flujo i18n

```mermaid
flowchart LR
    A["Sitio Original hds.cx<br/>WordPress + Elementor"] --> B["Auditoría Técnica"]
    B --> B1["noindex + Sitemap 404"]
    B --> B2["151 req / 4.88 MB / LCP 20.3s"]
    B --> B3["Menú 3/10 + Sin Casos"]

    C["Rediseño Astro 7 + TS + Tailwind v4"] --> D["Static HTML + 1 Isla React"]
    C --> E["Content Collections MDX + Zod"]
    C --> F["10 Diagramas SVG + Canvas Idle"]

    D --> G["Lighthouse 100/100/100/100"]
    E --> H["70 Páginas: /es /en /pt + hreflang"]
    F --> I["CLS = 0 · 231 KiB · 7 requests"]
```

### Flujo de Internacionalización (`translationKey` + `hreflang`)

```mermaid
flowchart TD
    Root["/ (canonical → /es/)"] --> ES["/es/ (defaultLocale)"]
    Root --> EN["/en/"]
    Root --> PT["/pt/"]

    ES --> S_ES["/es/services/robotica-industrial/"]
    EN --> S_EN["/en/services/robotics/"]
    PT --> S_PT["/pt/services/robotica/"]

    S_ES -. "hreflang + translationKey" .- S_EN
    S_EN -. "hreflang + translationKey" .- S_PT
    S_PT -. "hreflang x-default → es" .- S_ES
```

---

## 3. Comparativa Real Medida: Antes vs. Después (Lighthouse v13.6.0)

> [!success] Resultado Verificado Post-Build (`dist/` con Assets Multimedia Reales)
> Se integraron el video del Hero (póster AVIF 21 KiB + WebM/MP4 diferido en `requestIdleCallback`), los 28 logos reales en `ClientsMarquee`, contadores `easeOutExpo`, pipeline de 5 etapas, tickers diagonales y fotografías reales por sección en AVIF/WebP. El peso total cayó un **78.2%** (incluyendo video) con **CLS = 0**, **LCP 0.9 s (Móvil) / 0.5 s (Desktop)** y puntajes **100/100/100/100 tanto en Móvil como en Desktop**.

| Dimensión | `hds.cx` Original (Móvil / PC) | Nuevo Rediseño Astro + Assets Reales (Móvil / PC) |
| :--- | :---: | :---: |
| **Lighthouse Performance** | **54** / **56** | **100** / **100** |
| **Lighthouse Accessibility** | **91** / **86** | **100** / **100** |
| **Lighthouse Best Practices** | **96** / **100** | **100** / **100** |
| **Lighthouse SEO** | **54** / **54** | **100** / **100** |
| **LCP (Largest Contentful Paint)** | `20.3 s` / `6.8 s` | `0.9 s` / `0.5 s` |
| **FCP (First Contentful Paint)** | `11.9 s` / `4.1 s` | `0.9 s` / `0.2 s` |
| **CLS (Cumulative Layout Shift)** | `0.003` / `0.004` | `0` / `0` |
| **Peso Total** | `4,881 KiB` (`151 req`) | `1,065 KiB` incl. video (`1,233 KiB` PC) |
| **Rastreo e Indexación** | `noindex, nofollow` + `/wp-sitemap.xml` 404 | `index, follow`, `robots.txt` + `sitemap-index.xml` (70 URLs) |
| **Cobertura de Servicios** | Menú muestra `3 / 10` | **10 / 10** páginas dedicadas con fotos reales + SVG + JSON-LD |
| **Datos Estructurados** | `0` bloques JSON-LD | `Organization`, `Service`, `Article`, `BreadcrumbList` |

---

## 4. Guion Visual de Entrevista (4 Minutos)

1. **Minuto 1 — El Diagnóstico (Impacto de Negocio):**
   - Abre `https://hds.cx/` y muestra en DevTools `<meta name="robots" content="noindex, nofollow">` y el `404` de `/sitemap.xml`.
   - Señala el placeholder `$99/mo` residual en la home, los contadores en `0` y el menú que oculta 7 de los 10 servicios reales.
   - *Mensaje clave:* *"HDS trabaja con Stellantis, Mercedes-Benz, Toyota y Nucleoeléctrica, pero su web era invisible en Google y tardaba 20 segundos en pintar el contenido principal en móvil."*
2. **Minuto 2 — Las Restricciones Reales (Criterio de Ingeniería):**
   - Explica las dos restricciones: **sin acceso al backend** y **sin fotografías reales de planta**.
   - *Mensaje clave:* *"Modelé un CMS autónomo con Astro Content Collections + MDX + Zod y reemplacé las fotos genéricas de plantilla por 10 esquemáticos técnicos SVG de Robcad, PLC, Fluke y Romer Arm con CLS igual a cero."*
3. **Minuto 3 — La Arquitectura (Decisiones y SEO Internacional):**
   - Muestra el diagrama Mermaid de arquitectura y cambia de idioma dentro de una ficha técnica (`/es/services/robotica-industrial/` → `/en/services/robotics/` → `/pt/services/robotica/`).
   - *Mensaje clave:* *"Astro entrega HTML estático sin JavaScript innecesario; solo hidratamos React en el formulario de contacto. Cada URL emite su `canonical`, `hreflang` cruzado y JSON-LD tipado."*
4. **Minuto 4 — Evidencia Cuantitativa (Lighthouse Antes vs. Después):**
   - Muestra `lighthouse-antes.html` (Performance 54 / SEO 54 / LCP 20.3s) frente a `lighthouse-despues.report.html` (100 / 100 / 100 / 100, LCP 1.2s, 231 KiB).

---

## Notas Relacionadas
- [[02-Decisiones-Tecnicas]]
- [[03-Checklist-Demo-En-Vivo]]
- [Informe de Auditoría Completo](../audit-report.md)
