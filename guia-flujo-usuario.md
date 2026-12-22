# Guía de Flujo de Trabajo · `arquitech`

Prompts listos para copiar y pegar en cada paso:

---

### Paso 1 · Pedir 10 ideas *(Opcional · 0 lecturas de código)*
> Usa la skill `arquitech-studio`. Dame 10 ideas de shorts técnicos (40–50 segundos) sobre arquitectura de software, bases de datos, cloud native o agentes de IA. Incluye hook inicial, qué se vería en pantalla y cierre. No leas archivos del proyecto todavía.

---

### Paso 2 · Armar el guion para grabar tu audio *(0 lecturas de código)*
> Usa la skill `arquitech-studio`. Arma el guion para leer en voz alta sobre `[la idea N / tu tema]`: 100–125 palabras, hook directo en los primeros 3 segundos, frases cortas y un cierre accionable.

---

### Paso 3 · Guardar tu audio y pedir el Planning visual
Guarda tu grabación en:
```text
public/videos/<slug>/input/voz.wav   (también acepta .mp3 o .m4a)
```
*(Ejemplo: `public/videos/video-1-postgres-fk/input/voz.wav`)*

Luego pídele al agente:
> Ya dejé el audio en `public/videos/<slug>/input/`. Usa `arquitech-studio` para transcribirlo, revisar `INDICE.md` y proponerme el planning detallado por segundos de qué mostrar en pantalla. Espera mi confirmación antes de generar el video.

---

### Paso 4 · Confirmar (o ajustar) el Planning y generar el video
Si quieres cambiar algo, respóndele en lenguaje natural (ej. *"en el segundo 12 muestra mejor un bloque de código SQL y haz zoom a la columna user_id"*). Cuando estés conforme:
> Confirmado el planning. Genera el video `<slug>`, pasa `npm run revisar` hasta que `informe.txt` y `mosaico-6x6.png` queden perfectos, y renderiza el MP4 final en `salidas/<slug>/<slug>.mp4`.
