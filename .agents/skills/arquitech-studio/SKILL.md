---
name: arquitech-studio
description: Genera shorts verticales técnicos (1080x1920, 30fps) sobre arquitectura de software, bases de datos, programación, cloud e IA usando Remotion + JSON declarativo + personajes felinos 2D + Three.js opcional. Úsala para proponer ideas, redactar guiones, transcribir audios, armar el planning por segundos, compilar scene.json, revisar y renderizar el MP4 final.
---

# Arquitech Studio · Flujo Modular de 5 Fases (Bajo Consumo de Tokens)

Este proyecto separa estrictamente:
- `src/engine/` → **Motor estable (NO LEER ni editar en la producción normal de videos)**.
- `src/templates/` → **Plantillas reutilizables** (nodos técnicos 2D, `characters/`, `props/` y `Architecture3DScene.tsx` opcional).
- `src/data/videos/<slug>/` → **Datos declarativos** (`transcription.json` + `scene.json`).

## Reglas Obligatorias de Ahorro de Tokens
1. En **Fase 1 (Ideas)** y **Fase 2 (Guion)**, **NO leas ningún archivo de `src/`**.
2. Lee **`INDICE.md`** primero antes de abrir cualquier código.
3. Usa **`CHULETA.md`** para construir `scene.json` en lugar de leer `src/engine/`.
4. Usa **`npm run transcribir -- <slug>`** para generar `transcription.json` directo en disco (nunca inventes timestamps).
5. Usa **`"captionsSource": "./transcription.json"`** y **`npm run compilar -- <slug>`** para hidratar subtítulos automáticamente.
6. **QA en 2 niveles:** por defecto lee solo `salidas/<slug>/revision/informe.txt` (0 tokens de visión). Solo abre `mosaico-4x4.png` / `mosaico-6x6.png` si `informe.txt` marca `⚠️` o el usuario pide corregir un detalle visual.

---

## Fase 1 · Ideas (Opcional)
- Propón 10 ideas de shorts técnicos (40–80s) sobre programación, arquitectura, bases de datos, cloud native o agentes de IA.
- Para cada idea entrega: título, hook inicial (<12 palabras), concepto visual sugerido y cierre.

## Fase 2 · Guion para Locución (Estructuras Recomendadas)
Redacta un guion fluido pensado para leer en voz alta (**110–145 palabras**, frases cortas y cierre accionable) eligiendo la estructura más adecuada:
- **Estructura A (Técnica + Analogía):** Hook cotidiano (<5s, no técnico) → Explicación técnica real → Analogía cotidiana corta (4–8s) → Código/regla práctica → Cierre accionable.
- **Estructura B (Error -> Fix):** Hook → Flujo/tabla con el fallo → Zoom al culpable → Fix en código → Flujo sano.
- **Estructura C (Versus / Decisión):** Hook → Opción A → Opción B → Veredicto visual.
- **Regla "Intuición antes que Jerga" (*Problema → Solución → Nombre*):** nunca sueltes un término técnico sin contexto previo. Primero describe el problema o la analogía física y remata con el nombre real (ej. *"para no perderte entre versiones, sellas la caja con una etiqueta única: ese es el Release ID"*). Máximo 1–2 revelaciones de términos clave por guion.
- Indica al usuario guardar su audio en `public/videos/<slug>/input/`.

## Fase 3 · Transcripción Local y Planning con Equilibrio Visual (Gate)
1. Ejecuta `npm run transcribir -- <slug>`.
2. Lee **`INDICE.md`** y aplica la **regla de equilibrio 70/30**:
   - **70–80% Ingeniería:** diagramas, tablas SQL, conectores y código (`DbTableNode`, `ServiceNode`, `AnimatedConnector`, `CodeBlockOverlay`). Siempre que el guion nombre una herramienta o marca tech (Git, AWS, Google Cloud, Docker, Kubernetes, PostgreSQL, Redis, OpenAI...), usa su icono `"brand:<slug>"` en `ServiceNode` o `CalloutBadge` para identificación visual inmediata. Sincroniza un `pop` o highlight visual justo en el frame donde se revela cada término técnico clave.
   - **20–30% Escenarios 2D Vivos (solo cuando haya analogías físicas):** usa `cat-actor` (avatar `host` o personajes del catálogo) + `prop-2d` únicamente si la analogía cotidiana gana claridad al verse animada (máximo 1–2 tramos cortos por short).
3. Presenta el **Planning por segundos** y **espera confirmación** del usuario antes de escribir `scene.json`.

## Fase 4 · Construcción Declarativa (`scene.json`)
1. Si hace falta un personaje o plantilla nueva, créala desde `_plantilla.json` / `_plantilla.tsx`, regístrala, verifícala con `npm run ficha -- char:<nombre>` y actualiza `INDICE.md`.
2. Lee `CHULETA.md` y crea `src/data/videos/<slug>/scene.json` con `"captionsSource": "./transcription.json"`, usando los SFX por categoría de `INDICE.md` y música base (`sfx/music/tech_pulse.wav` o `lofi_code.wav`). Si el video dura más de 60s, ejecuta `npm run musica -- <segundos>`.
   - **Audio ya editado/filtrado por el usuario:** si el usuario indica que el audio ya tiene edición o filtros previos (o el archivo incluye `-editado` / `-filtrado`), pon `"skipFilters": true` dentro de `"audio"` en `scene.json` para no reaplicarle normalización/filtros. Si es audio crudo sin editar, déjalo omitido (`false`).
3. Registra la escena en `src/data/videos/index.ts` y actualiza `VIDEO_ACTIVE_DEFAULT = "<slug>"`.
4. Ejecuta `npm run compilar -- <slug>` (hidrata subtítulos, aplica música por defecto y filtra SFX a máx. 1 cada 1.5s) y `npm run comprobar`.

## Fase 5 · QA en 2 Niveles y Render Final
1. Ejecuta `npm run revisar -- <slug>` (modo rápido 16 puntos; usa `--full` solo si el usuario pide matriz 6x6 completa).
2. Lee **`salidas/<slug>/revision/informe.txt`**. Si dice `✅ Todo bien`, **no gastes tokens abriendo imágenes** y pasa directo al render.
3. Si `informe.txt` reporta `⚠️`, o si el usuario ve el video y te pide corregir algo, abre `mosaico-4x4.png` (o `mosaico-6x6.png` con `--full`), corrige `scene.json` y repite.
4. Ejecuta `npm run render -- <slug>` (o `npm run render -- <slug> --sin-filtros` si el audio ya venía editado/filtrado y no pusiste `"skipFilters": true`) → `salidas/<slug>/<slug>.mp4` y actualiza `INDICE.md`.
