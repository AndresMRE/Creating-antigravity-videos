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
- `stage-2d` (`Stage2DNode.tsx`): Tarjeta de escenario/objeto 2D ilustrado para analogías visuales (`variant`: `dining-table`, `kitchen-stove`, `kitchen-overload`, `phone-tiktok`, `server-rack`, más `label`, `badge`, `footer`, `accent`, `height`).
- `AnimatedConnector` (`AnimatedConnector.tsx`): Flechas SVG animadas (`strokeDashoffset`) entre dos nodos/columnas con paquetes de datos viajando y etiqueta opcional.

## 2. Personajes 2D y Props para Analogías (`src/templates/characters/` y `props/`)
- `cat-actor` (`CatActorNode.tsx` / `CatActor2D.tsx`): Gato 2D vectorial parado sobre sus patas traseras (postura felina erguida). Poses: `idle`, `explaining`, `pointing`, `pressing`, `thinking`, `celebrating`, `conducting` (con batuta). Expresiones: `neutral`, `happy`, `focused`, `surprised`, `wink`. Outfits: `none`, `hoodie`, `vest`, `lab-coat`, `jacket`, `conductor`, `waiter` (con bandeja/cloche), `chef` (con espátula). Sombreros: `none`, `top-hat`, `cap`, `beanie`, `chef-hat`.
  - **`host`** (`host.json`): Avatar principal del canal — gato smokin negro/blanco, sombrero de copa, lentes redondos y moño azul.
  - **`host-director`** (`host-director.json`): Variante del host con frac de director de orquesta (`conductor`).
  - **`musico-1` / `musico-2` / `musico-3`**: Gatos músicos para escenas de orquesta/coordinación.
  - **`mesero`** (`mesero.json`): Gato mesero bicolor naranja/crema con chaleco formal, delantal blanco, moño rojo y bandeja con campana plateada (analogía API / mensajero).
  - **`chef` / `chef-2`** (`chef.json` / `chef-2.json`): Gatos cocineros con gorro `chef-hat`, chaqueta doble botonadura blanca y espátula (analogías de cocina / servidores Backend).
  - Plantilla para crear más personajes: `src/templates/characters/_plantilla.json` (y editor visual `CharacterStudio` en `npm run estudio`).
- `prop-2d` (`InteractiveProp.tsx`): Objetos cotidianos reutilizables con contador y pulso por `triggers`: `button-panel`, `traffic-light`, `queue-counter`, `parcel-box`, `lock-shield`.

## 3. Escena 3D Modular (`src/templates/three/`)
- `Architecture3DScene.tsx`: Activada declarativamente en `scene.json` con `"layer3d": { "enabled": true, "startFrame": ..., "endFrame": ..., "layers": [...] }`.

## 4. Paleta y Acentos (`src/engine/theme/tokens.ts`)
- Fondo base: `#0B0F19` · Tarjetas: `#111827` · Resolución: `1080x1920 @ 30fps`.
- Acentos válidos en `color` / `accent`: `cyan`, `emerald`, `amber`, `violet`, `rose`.

## 5. Audio e Identidad Sonora (`public/sfx/`) — Máx. 1 SFX cada 1.5s (vol 0.18–0.30)
- **Identidad de marca (afinados en Am / C):** `brand_intro` (inicio/hook), `data_pulse` (paquetes/flujos), `tech_chime` (cierre/confirmación), `orquesta_16bit` (loop chiptune 16-bit de 11.6s para analogía de orquesta).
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
- `video-6-factor5-cloudnative` | 63.0s (1889f) | JSON: `src/data/videos/video-6-factor5-cloudnative/scene.json` | Audio: `public/videos/video-6-factor5-cloudnative/input/factor-5-cloudnative.wav` | Cloud Native Factor 5: Build, Release, Run (Separar empaquetado, configuración inmutable con etiqueta única y ejecución; analogía sello de seguridad y lote, rollback rápido sin editar en vivo).
- `video-7-factor6-cloudnative` | 60.2s (1806f) | JSON: `src/data/videos/video-7-factor6-cloudnative/scene.json` | Audio: `public/videos/video-7-factor6-cloudnative/input/factor-6-cloudnative.wav` | Cloud Native Factor 6: Processes (Stateless: no guardar sesiones ni archivos en RAM/disco del servidor; analogía cajero de banco y bóveda central; persistir en PostgreSQL y Redis).
- `video-8-factor7-cloudnative` | 72.7s (2181f) | JSON: `src/data/videos/video-8-factor7-cloudnative/scene.json` | Audio: `public/videos/video-8-factor7-cloudnative/input/que-es-kubernetes.wav` | ¿Qué es Kubernetes? (Contenedores, pico de 10.000 usuarios, orquestador, analogía 2D 16-bit con `host-director` y gatos músicos, Pods, YAML `replicas: 3` y self-healing).
- `video-9-que-es-un-servidor` | 135.2s (4055f) | JSON: `src/data/videos/video-9-que-es-un-servidor/scene.json` | Audio: `public/videos/video-9-que-es-un-servidor/input/que-es-un-servidor-mejorada-v2.wav` | ¿Qué es un Servidor? (Cómo funciona TikTok por dentro: computadora física 24/7 vs Cliente, escenarios 2D de restaurante con `host`, `mesero` y `chef`/`chef-2` + `stage-2d` para Frontend, API / "API para los panas", Backend con PostgreSQL, sobrecarga de 1 servidor y escala en miles con CDN).
