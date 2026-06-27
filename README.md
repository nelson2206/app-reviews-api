# App Reviews API · Google Play

Backend serverless (funciones de Vercel) que extrae reseñas de **Google Play**, para alimentar la app web [app-reviews-scraper](https://github.com/nelson2206/app-reviews-scraper). Parte del [Hub de Herramientas de Minsait Business Consulting Perú](https://nelson2206.github.io/mbc-hub/).

> ¿Por qué un backend? La App Store de Apple permite llamadas desde el navegador, pero Google Play **no** (bloquea CORS). Estas funciones usan `google-play-scraper` del lado del servidor y devuelven los datos con CORS abierto.

## Desplegar en Vercel (1 clic)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/nelson2206/app-reviews-api)

1. Pulsa el botón, inicia sesión en Vercel e **importa** este repo.
2. Vercel detecta las funciones en `/api` automáticamente (no requiere configuración).
3. Al terminar, copia la URL del proyecto (ej. `https://app-reviews-api.vercel.app`).
4. Pégala en la app web (botón **⚙ Google Play** → campo "URL del backend"). Se guarda en tu navegador.

Plan **Hobby (gratis)** es suficiente.

## Endpoints

### `GET /api/gplay-search`
Busca apps en Google Play.

| Query | Default | Descripción |
|-------|---------|-------------|
| `term` | — (requerido) | Empresa o app a buscar |
| `country` | `pe` | Código de país |
| `lang` | `es` | Idioma |

Respuesta: `{ count, apps: [{ appId, title, developer, icon, score, genre }] }`

### `GET /api/gplay-reviews`
Extrae reseñas (paginado) y las normaliza al esquema común.

| Query | Default | Descripción |
|-------|---------|-------------|
| `appId` | — (requerido) | Package name (ej. `pe.com.banbif.pnappmobile`) |
| `country` | `pe` | Código de país |
| `lang` | `es` | Idioma |
| `max` | `300` | Máximo de reseñas (tope 1000) |
| `name` | — | Nombre legible de la app (opcional) |

Respuesta: `{ app_id, count, reviews: [...] }` con los campos
`source, app_name, app_id, review_id, review_title, review_text, rating, user_name, review_date, app_version, developer_response, country, extracted_at`.

## Local

```bash
npm install
# probar los handlers sin desplegar:
node _test.mjs
```

---
*Fuente: Google Play (datos públicos). Uso analítico interno (voz del cliente).*
