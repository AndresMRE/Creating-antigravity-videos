# Chuleta de `SceneConfig` (1080x1920 @ 30fps)

Usa esta referencia en lugar de abrir `src/engine/`.

## Zonas Seguras Verticales (1080 x 1920)
- `x` recomendado para nodos centrados: `540` (ancho máx recomendado: `880` para tablas/código, `420–540` para servicios).
- `y` libre para diagramas: **`220` a `1340`**.
- `y = 1495..1760`: reservado para `DynamicCaptions` (`variant: "bottom"`).
- `variant: "hero"`: subtítulo grande centrado en `y = 760` cuando no hay nodos en pantalla.

## Estructura Mínima de `src/data/videos/<slug>/scene.json`
```json
{
  "id": "<slug>",
  "fps": 30,
  "width": 1080,
  "height": 1920,
  "durationInFrames": 900,
  "audio": {
    "voiceSrc": "videos/<slug>/input/<archivo_audio>",
    "musicSrc": "sfx/music/tech_pulse.wav",
    "musicVolume": 0.12,
    "skipFilters": false,
    "sfx": [
      { "frame": 0, "sound": "brand_intro", "volume": 0.25 },
      { "frame": 180, "sound": "whoosh", "volume": 0.22 },
      { "frame": 420, "sound": "data_pulse", "volume": 0.22 }
    ]
  },
  "captionsSource": "./transcription.json",
  "captionHighlights": ["PostgreSQL", "Redis", "Foreign Key"],
  "captions": [],
  "nodes": [],
  "connections": [],
  "highlights": [],
  "camera": []
}
```
> Al correr `npm run compilar -- <slug>`, `captions` y `durationInFrames` se hidratan solos desde `transcription.json`.

## Snippets de Nodos, Conexiones, Highlights y Cámara

### `db-table`
```json
{
  "id": "tbl-users", "type": "db-table", "x": 540, "y": 540, "width": 780, "enterAtFrame": 30,
  "data": {
    "tableName": "users", "engine": "PostgreSQL",
    "columns": [
      { "name": "id", "type": "UUID", "isPk": true },
      { "name": "email", "type": "VARCHAR(255)", "isUnique": true }
    ]
  }
}
```

### `service` (acepta iconos base o `"brand:<slug>"` de `simple-icons`)
```json
{
  "id": "svc-redis", "type": "service", "x": 540, "y": 320, "width": 460, "enterAtFrame": 60,
  "data": { "label": "Git Flow", "subtitle": "main <- feature", "icon": "brand:git", "useBrandColor": true, "badge": "VCS", "accent": "amber" }
}
```

### `code-block`
```json
{
  "id": "code-1", "type": "code-block", "x": 540, "y": 1180, "width": 880, "enterAtFrame": 240,
  "data": {
    "filename": "query.sql", "language": "sql",
    "code": "SELECT * FROM users\nWHERE id = $1;",
    "typing": { "startFrame": 245, "endFrame": 320 }
  }
}
```

### `cat-actor` y `prop-2d` (solo para analogías cotidianas)
```json
{ "id": "cat-host", "type": "cat-actor", "x": 360, "y": 680, "enterAtFrame": 445, "exitAtFrame": 674, "data": { "character": "host", "pose": "pressing", "expression": "focused", "facing": "right", "scale": 1.1, "triggers": [495, 520, 545, 570, 595] } }
{ "id": "prop-btn", "type": "prop-2d", "x": 730, "y": 650, "width": 380, "enterAtFrame": 445, "exitAtFrame": 674, "data": { "prop": "button-panel", "label": "Ascensor", "counterLabel": "Clics", "stateText": "PISO 4 · FIJO", "accent": "amber", "triggers": [495, 520, 545, 570, 595] } }
```

### `connections` + `highlights` + `camera`
```json
{ "id": "c1", "from": "tbl-orders", "fromAnchor": "col:user_id", "to": "tbl-users", "toAnchor": "col:id", "label": "FK", "startFrame": 180, "endFrame": 880, "color": "cyan", "packets": { "enabled": true, "speed": 1.2, "count": 2 } }
{ "targetId": "tbl-users", "subTarget": "id", "startFrame": 45, "endFrame": 150, "color": "amber", "dimOthers": true, "badgeText": "PK" }
{ "startFrame": 0, "endFrame": 160, "targetId": "tbl-users", "zoom": 1.08 }
```

## Crear una Plantilla Nueva (solo si ninguna de `INDICE.md` sirve)
1. Copia `src/templates/_plantilla.tsx` -> `src/templates/<MiNode>.tsx`.
2. Regístrala en `src/templates/registry.ts` y en `TemplatePreview` de `src/Root.tsx`.
3. Ejecuta `npm run ficha -- <type>` y revisa `salidas/fichas/<type>.png` (1 sola imagen).
4. Documenta el nuevo `type` en `INDICE.md`.
