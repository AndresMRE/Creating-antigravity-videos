# Índice del Estudio `arquitech`

> **Para el agente:** Lee este archivo SIEMPRE primero antes de abrir archivos en `src/`. Reutiliza las plantillas existentes y **actualiza este índice** cada vez que agregues una plantilla, personaje o video nuevo.

## 1. Plantillas Técnicas 2D (`src/templates/`)
Registro: `src/templates/registry.ts` · Molde para nuevas: `src/templates/_plantilla.tsx`

- `db-table` (`DbTableNode.tsx`): Tabla SQL con cabecera, badge de motor, columnas con iconos `PK` / `FK`, `UNIQUE`, highlight por columna (`subTarget: "<nombre_columna>"`) y `dimOthers`.
  - Anchors para conectores: `top`, `bottom`, `left`, `right`, `col:<nombre_columna>`.
- `service` (`ServiceNode.tsx`): Caja de microservicio, API, broker, caché o agente IA con badge y LED de estado.
  - Iconos base: `api-gateway`, `microservice`, `redis`, `rabbitmq`, `kafka`, `postgres`, `s3`, `llm-agent`, `client`, `cloud`.
  - **Iconos de marcas tech (`simple-icons` CC0):** usa `"brand:<slug>"` (ej. `brand:git`, `brand:github`, `brand:docker`, `brand:kubernetes`, `brand:googlecloud`, `brand:amazonwebservices`, `brand:postgresql`, `brand:redis`, `brand:openai`, `brand:python`, `brand:typescript`) + opcional `"useBrandColor": true`. También funciona en `callout`.
- `code-block` (`CodeBlockOverlay.tsx`): Ventana oscura con resaltado de sintaxis básico (`sql`, `typescript`, `json`, `yaml`, `bash`), modo `typing` opcional y highlight por líneas (`subTarget: "4"` o `"3-5"`).
- `callout` (`CalloutBadge.tsx`): Tarjeta de nota/métrica/alerta con badge y cuerpo en mono.
- `AnimatedConnector` (`AnimatedConnector.tsx`): Flechas SVG animadas (`strokeDashoffset`) entre dos nodos/columnas con paquetes de datos viajando y etiqueta opcional.

## 2. Personajes 2D y Props para Analogías (`src/templates/characters/` y `props/`)
- `cat-actor` (`CatActorNode.tsx` / `CatActor2D.tsx`): Gato 2D vectorial parado sobre sus patas traseras (postura felina erguida). Poses: `idle`, `explaining`, `pointing`, `pressing`, `thinking`, `celebrating`. Expresiones: `neutral`, `happy`, `focused`, `surprised`, `wink`.
  - **`host`** (`host.json`): Avatar principal del canal — gato smokin negro/blanco, sombrero de copa, lentes redondos y moño azul.
  - Plantilla para crear más personajes: `src/templates/characters/_plantilla.json` (y editor visual `CharacterStudio` en `npm run estudio`).
- `prop-2d` (`InteractiveProp.tsx`): Objetos cotidianos reutilizables con contador y pulso por `triggers`: `button-panel`, `traffic-light`, `queue-counter`, `parcel-box`, `lock-shield`.

## 3. Escena 3D Modular (`src/templates/three/`)
- `Architecture3DScene.tsx`: Activada declarativamente en `scene.json` con `"layer3d": { "enabled": true, "startFrame": ..., "endFrame": ..., "layers": [...] }`.

## 4. Paleta y Acentos (`src/engine/theme/tokens.ts`)
- Fondo base: `#0B0F19` · Tarjetas: `#111827` · Resolución: `1080x1920 @ 30fps`.
- Acentos válidos en `color` / `accent`: `cyan`, `emerald`, `amber`, `violet`, `rose`.

## 5. Audio e Identidad Sonora (`public/sfx/`) — Máx. 1 SFX cada 1.5s (vol 0.18–0.30)
- **Identidad de marca (afinados en Am / C):** `brand_intro` (inicio/hook), `data_pulse` (paquetes/flujos), `tech_chime` (cierre/confirmación).
- **Entrada de tarjeta/tabla:** `pop`, `pop2`, `entra`
- **Clic / botón / tecla:** `click`, `tick`, `enchufe`, `obturador`, `reloj`
- **Conexión / cambio de vista:** `whoosh`, `whoosh2`, `whoosh3`, `whoosh4`, `sale`, `pagina`, `papel`
- **Highlight / éxito:** `cristal`, `ok`, `logro`, `campana`, `burbuja`
- **Alerta / impacto:** `bleep`, `golpe`, `sub`, `mini`
- **Música de fondo sin Content ID (`vol 0.10–0.13`):** `sfx/music/tech_pulse.wav` (ritmo tech por defecto), `sfx/music/lofi_code.wav` (suave para código/explicación). Generador: `npm run musica`.

## 6. Videos Registrados (`src/data/videos/index.ts`)
- `example-db-video` | 24.0s (720f) | JSON: `src/data/example-db-video.json` | PostgreSQL `users` -> `orders` con Foreign Key `ON DELETE RESTRICT` (demo sin locución).
- `video-0-healthcheck` | 45.6s (1368f) | JSON: `src/data/videos/video-0-healthcheck/scene.json` | Audio: `public/videos/video-0-healthcheck/input/healtcheck-que-es-laidempotencia.wav` | Health Check end-to-end: ¿Qué es la idempotencia? (2D + 3D).
- `video-1-que-es-cloudnative` | 57.2s (1716f) | JSON: `src/data/videos/video-1-que-es-cloudnative/scene.json` | Audio: `public/videos/video-1-que-es-cloudnative/input/que-es-cloud-native.wav` | ¿Qué es Cloud Native? (Lift & Shift vs Cloud Native, Pets vs Cattle, Kubernetes, Stateless/Observable/Automatizado).
- `video-2-factor1-cloudnative` | 52.0s (1561f) | JSON: `src/data/videos/video-2-factor1-cloudnative/scene.json` | Audio: `public/videos/video-2-factor1-cloudnative/input/cloudnative-fator-1.wav` | Cloud Native Factor 1: Codebase (1 repo Git → múltiples despliegues, config externa y analogía franquicia).
- `video-3-factor2-cloudnative` | 61.3s (1838f) | JSON: `src/data/videos/video-3-factor2-cloudnative/scene.json` | Audio: `public/videos/video-3-factor2-cloudnative/input/factor2-cloudnative.wav` | Cloud Native Factor 2: Dependencies (Declarar en package.json/requirements.txt, aislar con Docker y analogía mueble sin tornillos).
- `video-4-factor3-cloudnative` | 61.6s (1847f) | JSON: `src/data/videos/video-4-factor3-cloudnative/scene.json` | Audio: `public/videos/video-4-factor3-cloudnative/input/factor3-cloudnative.wav` | Cloud Native Factor 3: Config (Separar secretos del código con variables de entorno, analogía televisor/Wi-Fi y proteger `.env` en `.gitignore`).
- `video-5-factor4-cloudnative` | 76.1s (2282f) | JSON: `src/data/videos/video-5-factor4-cloudnative/scene.json` | Audio: `public/videos/video-5-factor4-cloudnative/input/factor4-cloudnative.wav` | Cloud Native Factor 4: Backing Services (PostgreSQL, Redis, SMTP como recursos intercambiables local/cloud, analogía enchufe eléctrico y URL de conexión en `.env` en lugar de IP fija).
