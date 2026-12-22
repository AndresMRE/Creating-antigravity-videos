# Índice del Estudio `arquitech`

> **Para el agente:** Lee este archivo SIEMPRE primero antes de abrir archivos en `src/`. Reutiliza las plantillas existentes y **actualiza este índice** cada vez que agregues una plantilla nueva o un video nuevo.

## 1. Plantillas 2D Reutilizables (`src/templates/`)
Registro: `src/templates/registry.ts` · Molde para nuevas: `src/templates/_plantilla.tsx`

- `db-table` (`DbTableNode.tsx`): Tabla SQL con cabecera, badge de motor, columnas con iconos `PK` / `FK`, `UNIQUE`, highlight por columna (`subTarget: "<nombre_columna>"`) y `dimOthers`.
  - Anchors para conectores: `top`, `bottom`, `left`, `right`, `col:<nombre_columna>`.
- `service` (`ServiceNode.tsx`): Caja de microservicio, API, broker, caché o agente IA con badge y LED de estado.
  - Iconos disponibles: `api-gateway`, `microservice`, `redis`, `rabbitmq`, `kafka`, `postgres`, `s3`, `llm-agent`, `client`, `cloud`.
- `code-block` (`CodeBlockOverlay.tsx`): Ventana oscura con resaltado de sintaxis básico (`sql`, `typescript`, `json`, `yaml`, `bash`), modo `typing` opcional y highlight por líneas (`subTarget: "4"` o `"3-5"`).
- `callout` (`CalloutBadge.tsx`): Tarjeta de nota/métrica/alerta con badge y cuerpo en mono.
- `AnimatedConnector` (`AnimatedConnector.tsx`): Flechas SVG animadas (`strokeDashoffset`) entre dos nodos/columnas con paquetes de datos viajando y etiqueta opcional.

## 2. Escena 3D Modular (`src/templates/three/`)
- `Architecture3DScene.tsx`: Activada declarativamente en `scene.json` con `"layer3d": { "enabled": true, "layers": [...] }`. Ideal para capas isométricas o clusters de servidores detrás de los nodos 2D nítidos.

## 3. Paleta y Acentos (`src/engine/theme/tokens.ts`)
- Fondo base: `#0B0F19` · Tarjetas: `#111827` · Resolución: `1080x1920 @ 30fps`.
- Acentos válidos en `color` / `accent`: `cyan`, `emerald`, `amber`, `violet`, `rose`.

## 4. Efectos de Sonido Disponibles (`public/sfx/`)
`pop`, `pop2`, `click`, `ok`, `bleep`, `whoosh`, `whoosh2`, `whoosh3`, `whoosh4`, `tick`, `cristal`, `entra`, `sale`

## 5. Videos Registrados (`src/data/videos/index.ts`)
- `example-db-video` | 24.0s (720f) | JSON: `src/data/example-db-video.json` | PostgreSQL `users` -> `orders` con Foreign Key `ON DELETE RESTRICT` (demo sin locución).
- `video-0-healthcheck` | 45.6s (1368f) | JSON: `src/data/videos/video-0-healthcheck/scene.json` | Audio: `public/videos/video-0-healthcheck/input/healtcheck-que-es-laidempotencia.wav` | Health Check end-to-end: ¿Qué es la idempotencia? (2D + 3D).
