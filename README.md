# HDS Technology — Web Redesign

Rediseño integral de alto rendimiento e internacionalización (i18n) para el sitio web corporativo de **HDS Technology S.R.L.**

## Stack Tecnológico

- **Framework:** [Astro](https://astro.build/) + [React](https://react.dev/)
- **Lenguaje:** TypeScript
- **Estilos:** [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`)
- **Contenido:** MDX (`@astrojs/mdx`) + validación de esquemas con Zod
- **Tipografías:** Inter, Space Grotesk y JetBrains Mono (`@fontsource-variable/*`)
- **SEO:** Sitemap automático (`@astrojs/sitemap`), metadatos Open Graph y soporte multi-idioma (`es`, `en`, `pt`)

## Estructura del Proyecto

```text
src/
├── components/     # Componentes de UI (home, portfolio, common, etc.)
├── content/        # Colecciones de contenido en MDX
├── i18n/           # Diccionarios y utilidades de internacionalización (es/en/pt)
├── layouts/        # Layouts base
└── pages/          # Rutas dinámicas por idioma ([lang]/...)
public/
├── images/         # Recursos gráficos y Open Graph
└── video/          # Video hero y subtítulos (.vtt)
```

## Comandos

| Comando | Descripción |
| --- | --- |
| `npm install` | Instala las dependencias del proyecto |
| `npm run dev` | Inicia el servidor de desarrollo local |
| `npm run build` | Ejecuta `astro check` y compila el sitio para producción |
| `npm run preview` | Previsualiza la compilación de producción localmente |
