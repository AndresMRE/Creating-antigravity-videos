# Reglas de Estudio `arquitech` (Ahorro de Tokens)

1. **Lee `INDICE.md` SIEMPRE primero** antes de abrir archivos en `src/`.
2. **NO leas `src/engine/`** al crear videos: usa `CHULETA.md` para el contrato JSON `SceneConfig`.
3. **Fases de Ideas y Guion (0 lecturas de código):** si el usuario solo pide ideas o guion, no abras ningún archivo de `src/`.
4. **Transcripción directa a disco:** usa siempre `npm run transcribir -- <slug>`. Nunca inventes ni estimes timestamps manualmente.
5. **Hidratación automática de subtítulos:** usa `"captionsSource": "./transcription.json"` + `npm run compilar -- <slug>` en lugar de copiar cientos de palabras/frames a mano.
6. **Gate de Storyboard:** tras transcribir, presenta siempre el planning por segundos y espera la confirmación/edición del usuario antes de escribir `scene.json`.
7. **Inspección visual en 1 sola imagen:** revisa únicamente `salidas/<slug>/revision/informe.txt` y `salidas/<slug>/revision/mosaico-6x6.png` (36 capturas).
8. **Mantén `INDICE.md` actualizado** cada vez que crees una plantilla o video nuevo.
