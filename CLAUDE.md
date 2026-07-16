# CLAUDE.md

Contexto para trabajar en este proyecto con Claude Code. Corto a propósito — para estado actual y próximos pasos, ver **ROADMAP.md** antes de empezar cualquier tarea.

## Stack

- **Astro v6** (static output), sin framework UI (no React/Vue/etc.)
- `@astrojs/mdx` y `@astrojs/sitemap` como únicas integraciones
- Node >=22.12.0
- CSS plano con custom properties, sin Tailwind ni otro framework
- Content Collections v2 (glob loader) para el catálogo de autos

## Estructura

```
src/
├── layouts/Layout.astro     # SEO, schema.org, OG tags, WhatsApp float
├── components/              # Header, Footer, Hero, TrustStrip, CarCard,
│                             #   WhatsAppFloat, InstagramFeed, ContactBlock
├── pages/                    # index, catalogo/index, catalogo/[slug], nosotros, contacto, 404
├── content/autos/*.md        # un archivo por auto del catálogo
├── content.config.ts         # schema zod de la colección "autos"
└── styles/global.css         # paleta, tipografía, botones, grid (tokens de diseño)
```

## Convenciones y cosas que NO tocar sin avisar

- **Número de WhatsApp**: placeholder `59899000000` repetido en 5 archivos (`Hero.astro`, `Header.astro`, `catalogo/[slug].astro`, `nosotros.astro`, `contacto.astro`). Si se actualiza, cambiar las 5 ocurrencias juntas, no una sola.
- **Teléfonos de schema.org en `Layout.astro`**: ya tienen datos reales de sucursal (distintos del WhatsApp placeholder) — no confundirlos ni sobrescribirlos con el placeholder.
- **Tokens de diseño**: viven solo en `src/styles/global.css`. No introducir un framework UI ni duplicar variables de color/tipografía en otro lado.
- **Autos nuevos**: agregar como `.md` en `src/content/autos/`, respetando el schema definido en `src/content.config.ts` (title, slug, year, brand, model, price, currency, km, fuel, transmission, color, type, featured, images, description, publishedAt).
- **`site` en `astro.config.mjs`**: ya apunta a `https://www.oyarzabal.com.uy` (dominio de producción). Mantenerlo sincronizado con el deploy real, no cambiarlo sin confirmar con el cliente.

## Comandos útiles

| Comando | Acción |
| :--- | :--- |
| `npm install` | Instala dependencias |
| `npm run dev` | Servidor de desarrollo en `localhost:4321` |
| `npm run build` | Build de producción a `./dist/` — correr como sanity check antes de retomar trabajo |
| `npm run preview` | Preview del build local |
| `npm run astro -- <cmd>` | CLI de Astro (ej. `astro check`) |

Deploy: Netlify (`netlify.toml` en la raíz, `NODE_VERSION=22`).

---

**Ver ROADMAP.md para estado actual y próximos pasos antes de empezar cualquier tarea nueva.**
