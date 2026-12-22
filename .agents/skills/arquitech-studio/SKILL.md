---
name: arquitech-studio
description: Genera shorts verticales técnicos (1080x1920, 30fps) sobre arquitectura de software, bases de datos, programación, cloud e IA usando Remotion + JSON declarativo + Three.js opcional. Úsala para proponer ideas, redactar guiones, transcribir audios, armar el planning por segundos, compilar scene.json, revisar la matriz 6x6 y renderizar el MP4 final.
---

# Arquitech Studio · Flujo Modular de 5 Fases (Bajo Consumo de Tokens)

Este proyecto separa estrictamente:
- `src/engine/` → **Motor estable (NO LEER ni editar en la producción normal de videos)**.
- `src/templates/` → **Plantillas reutilizables** (2D HTML/SVG + `Architecture3DScene.tsx` opcional).
- `src/data/videos/<slug>/` → **Datos declarativos** (`transcription.json` + `scene.json`).

## Reglas Obligatorias de Ahorro de Tokens
1. En **Fase 1 (Ideas)** y **Fase 2 (Guion)**, **NO leas ningún archivo de `src/`**.
2. Lee **`INDICE.md`** primero antes de abrir cualquier código.
3. Usa **`CHULETA.md`** para construir `scene.json` en lugar de leer `src/engine/`.
4. Usa **`npm run transcribir -- <slug>`** para generar `transcription.json` directo en disco (nunca inventes ni copies timestamps a mano).
5. Usa **`"captionsSource": "./transcription.json"`** y **`npm run compilar -- <slug>`** para hidratar subtítulos automáticamente.
6. Inspecciona visualmente en **1 sola imagen**: `salidas/<slug>/revision/informe.txt` + `salidas/<slug>/revision/mosaico-6x6.png`.

---

## Fase 1 · Ideas (Opcional)
- Propón 10 ideas de shorts técnicos (40–55s) sobre programación, arquitectura, bases de datos, cloud native o agentes de IA.
- Para cada idea entrega: título, hook inicial (<12 palabras con problema o cifra concreta), concepto visual sugerido y cierre.

## Fase 2 · Guion para Locución
- Redacta un guion fluido pensado para ser leído en voz alta (aprox. 95–130 palabras para ~40–50s):
  - Hook directo en los primeros 3 segundos (sin saludos ni relleno).
  - Frases cortas y claras, fáciles de acompañar con diagramas, tablas o código.
  - Cierre memorable o regla práctica accionable.
- Indica al usuario que guarde su audio en `public/videos/<slug>/input/` (`.wav`, `.mp3` o `.m4a`).

## Fase 3 · Transcripción Local y Propuesta de Planning (Gate de Aprobación)
1. Ejecuta `npm run transcribir -- <slug>`.
2. Lee **`INDICE.md`** para saber qué plantillas existen y qué conviene reutilizar (o si hace falta una nueva).
3. Presenta al usuario un **Planning detallado por segundos** alineado con las frases impresas en consola, indicando qué plantilla (`DbTableNode`, `ServiceNode`, `AnimatedConnector`, `CodeBlockOverlay`, `Architecture3DScene`, etc.), qué `highlight` y qué movimiento de cámara ocurrirá en cada tramo.
4. **Detente y espera** la confirmación o ajustes del usuario antes de generar `scene.json`.

## Fase 4 · Construcción Declarativa (`scene.json`)
1. Si el planning aprobado requiere una plantilla inexistente, créala desde `src/templates/_plantilla.tsx`, regístrala en `src/templates/registry.ts`, verifícala con `npm run ficha -- <type>` y actualiza `INDICE.md`.
2. Lee `CHULETA.md` y crea `src/data/videos/<slug>/scene.json` usando `"captionsSource": "./transcription.json"`, `nodes`, `connections`, `highlights`, `camera` y `audio` (`sfx` sutiles de `INDICE.md`).
3. Registra la escena en `src/data/videos/index.ts` y actualiza `VIDEO_ACTIVE_DEFAULT = "<slug>"`.
4. Ejecuta:
   - `npm run compilar -- <slug>`
   - `npm run comprobar` (debe terminar con 0 errores).

## Fase 5 · QA Matriz 6x6 y Render Final
1. Ejecuta `npm run revisar -- <slug>`.
2. Lee `salidas/<slug>/revision/informe.txt` y la única imagen `salidas/<slug>/revision/mosaico-6x6.png`.
3. Verifica salud técnica (0 avisos) y alto impacto visual (ningún tramo estático largo, zoom/highlights claros, subtítulos legibles sin tapar nodos). Si algo falla, ajusta `scene.json`, re-compila y vuelve a ejecutar `npm run revisar -- <slug>`.
4. Con todo validado, ejecuta `npm run render -- <slug>` para generar `salidas/<slug>/<slug>.mp4` (1080x1920, 30fps, audio a `-16 LUFS`) y actualiza `INDICE.md`.
