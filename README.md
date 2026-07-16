# Automóviles Oyarzabal

Sitio web para la automotora Automóviles Oyarzabal, en Paso de los Toros, Uruguay. Funciona como catálogo de autos, complementa el Instagram de la empresa (@oyarzabalautomoviles) y convierte visitas hacia WhatsApp.

Construido con [Astro](https://astro.build) (sitio estático), MDX y sitemap. Sin framework de UI.

## Estructura del proyecto

```text
/
├── public/                  # Assets estáticos (logo, imágenes)
├── src/
│   ├── layouts/             # Layout base (SEO, schema.org, WhatsApp float)
│   ├── components/          # Header, Footer, Hero, CarCard, etc.
│   ├── pages/                # index, catálogo, nosotros, contacto
│   ├── content/autos/        # Un .md por auto del catálogo
│   └── styles/global.css     # Paleta, tipografía y estilos globales
└── package.json
```

## Instalación y desarrollo

Requiere Node >=22.12.0.

| Comando | Acción |
| :--- | :--- |
| `npm install` | Instala dependencias |
| `npm run dev` | Servidor de desarrollo en `localhost:4321` |
| `npm run build` | Build de producción a `./dist/` |
| `npm run preview` | Preview del build local antes de desplegar |
| `npm run astro -- --help` | Ayuda del CLI de Astro |

## Deploy

El sitio se despliega en Netlify (ver `netlify.toml`).

## Estado del proyecto

Para ver qué está hecho, qué está en curso y los próximos pasos, ver [ROADMAP.md](./ROADMAP.md).

## Más información

[Documentación de Astro](https://docs.astro.build) · [Discord de Astro](https://astro.build/chat)
