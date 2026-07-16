# Roadmap — Automóviles Oyarzabal

Actualizar esta sección al final de cada sesión de trabajo.

## Hecho

- Estructura completa del sitio: `Layout.astro` con SEO, schema.org, OG tags y WhatsApp float
- Componentes: Header, Footer, Hero, TrustStrip, CarCard, WhatsAppFloat, InstagramFeed, ContactBlock
- Páginas: index, catalogo/index, catalogo/[slug], nosotros, contacto, 404
- `src/styles/global.css` con paleta, tipografía, botones y grid completos
- Content Collections v2 configurada (`src/content.config.ts`), 6 autos de ejemplo cargados con imágenes de referencia
- `public/logo.jpg` copiado desde la raíz del proyecto
- Header: fix de scroll behavior, footer con logo, mapa de Google Maps real
- `netlify.toml` configurado para deploy automático (NODE_VERSION 22)
- Dominio de producción configurado en `astro.config.mjs` (`www.oyarzabal.com.uy`)

## Changelog resumido

- `db5da5c` — Initial commit from Astro
- `33a3827` — Implementación inicial completa del sitio Automóviles Oyarzabal
- `3b03b63` — feat: imágenes de referencia para los 6 autos del catálogo
- `62c04c6` — fix: header scroll behavior, footer logo y mapa Google Maps real
- `2994756` — chore: netlify.toml para deploy automático
- `dd5b040` — fix: NODE_VERSION a 22 para compatibilidad con Astro v6

## En curso

- Deploy en Netlify preparado (`netlify.toml` listo) pero falta confirmar que el sitio esté vinculado y en vivo con el dominio final

## Próximo / Pendiente

Todo lo siguiente requiere información o assets del cliente:

1. **Número real de WhatsApp** — reemplazar placeholder `59899000000` en `Hero.astro`, `Header.astro`, `catalogo/[slug].astro`, `nosotros.astro` y `contacto.astro`
2. **Fotos reales de autos** en `public/autos/` (hoy son imágenes de referencia)
3. **Foto de hero** en `public/hero-bg.jpg`
4. **Foto de local/equipo** en `public/nosotros-foto.jpg`
5. **Dirección y teléfonos** de sucursales 2 y 3 (sucursal 1 ya cargada en el schema.org de `Layout.astro`)
6. **Widget ID de Snapwidget** para el feed de Instagram
7. **Formspree o Netlify Forms** configurado para el formulario de contacto
8. **Confirmar dominio y completar el deploy** en Netlify
