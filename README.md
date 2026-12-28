# arquitech-studio

Estudio de generación de shorts verticales técnicos (1080×1920, 30 fps) sobre arquitectura de software, cloud, bases de datos y programación usando **Remotion**, JSON declarativo, personajes 2D y soporte opcional de Three.js.

## Documentación rápida

- `INDICE.md` — catálogo de plantillas, personajes, herramientas y videos.
- `CHULETA.md` — contrato JSON `SceneConfig`.
- `guia-flujo-usuario.md` — flujo de trabajo paso a paso para crear un video.
- `notas-para-mi-grabar-audio.md` — notas para grabar y preparar la voz en off.

## Comandos principales

```bash
npm install
npm run estudio                  # Abre Remotion Studio
npm run comprobar                # Verificación de TypeScript (tsc --noEmit)
npm run transcribir -- <slug>    # Transcribe audio a transcription.json
npm run compilar -- <slug>       # Hidrata y compila scene.json
npm run revisar -- <slug>        # QA automático en salidas/<slug>/revision/
npm run musica                   # Genera pistas musicales base
npm run render -- <slug>         # Renderiza el MP4 final
```

## Audios en el repositorio

- Los audios de utilidad en `public/sfx/` (efectos de sonido y música base) se incluyen en el repositorio.
- Los audios de voz en off en `public/videos/**/*.wav` están ignorados en `.gitignore`, **excepto** el de prueba `public/videos/video-0-healthcheck/input/healtcheck-que-es-laidempotencia.wav`.

## Créditos

- Los personajes, el contenido y el diseño visual del estudio son originales del autor de este repositorio.
- Inspirado en el repositorio de **@vive de lo tuyo**; únicamente algunos audios de utilidad en `public/sfx/` fueron tomados de un repositorio público que compartió.
