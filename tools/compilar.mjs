// Arquitech · COMPILADOR DE SCENE.JSON (hidrata captions desde transcription.json y valida referencias)
// Uso:
//   npm run compilar -- <slug>
import fs from "fs";
import path from "path";
import { leerVideoActivo } from "./videoActivo.mjs";

const slug = process.argv[2] ?? leerVideoActivo();
const scenePath =
  slug === "example-db-video"
    ? path.resolve("src/data/example-db-video.json")
    : path.resolve("src/data/videos", slug, "scene.json");

if (!fs.existsSync(scenePath)) {
  console.error(`No existe ${scenePath}`);
  process.exit(1);
}

const scene = JSON.parse(fs.readFileSync(scenePath, "utf8"));

if (scene.captionsSource && (!scene.captions || scene.captions.length === 0)) {
  const trPath = path.resolve(path.dirname(scenePath), scene.captionsSource);
  if (!fs.existsSync(trPath)) {
    console.error(`No existe captionsSource: ${trPath}`);
    process.exit(1);
  }
  const tr = JSON.parse(fs.readFileSync(trPath, "utf8"));
  const words = tr.words ?? [];
  const captions = [];
  let bucket = [];

  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    bucket.push(w);
    const endsSentence = /[.,:?!…]$/.test(w.word);
    const next = words[i + 1];
    if (endsSentence || bucket.length >= 4 || !next) {
      const startFrame = bucket[0].startFrame;
      const endFrame = next ? Math.max(startFrame + 6, next.startFrame - 1) : bucket[bucket.length - 1].endFrame + 12;
      captions.push({
        text: bucket.map((x) => x.word.replace(/[.,:]$/, "")).join(" "),
        startFrame,
        endFrame,
        variant: startFrame < 90 && (scene.nodes ?? []).every((n) => n.enterAtFrame > startFrame) ? "hero" : "bottom",
        accent: "cyan",
      });
      bucket = [];
    }
  }

  scene.captions = captions;
  if (!scene.durationInFrames && tr.durationInFrames) {
    scene.durationInFrames = tr.durationInFrames;
  }
}

// Identidad sonora y regla anti-saturación de SFX (mínimo 45 frames = 1.5s entre efectos)
if (scene.audio) {
  if (scene.audio.voiceSrc && scene.audio.musicSrc === undefined) {
    scene.audio.musicSrc = "sfx/music/tech_pulse.wav";
    scene.audio.musicVolume = scene.audio.musicVolume ?? 0.12;
  }
  if (Array.isArray(scene.audio.sfx) && scene.audio.sfx.length > 0) {
    const sorted = [...scene.audio.sfx].sort((a, b) => a.frame - b.frame);
    const filtered = [];
    let lastFrame = -999;
    for (const item of sorted) {
      if (item.frame - lastFrame >= 45) {
        filtered.push({ ...item, volume: Math.min(0.30, item.volume ?? 0.24) });
        lastFrame = item.frame;
      }
    }
    scene.audio.sfx = filtered;
  }
}

fs.writeFileSync(scenePath, JSON.stringify(scene, null, 2) + "\n", "utf8");

const nodeMap = new Map((scene.nodes ?? []).map((n) => [n.id, n]));
const errors = [];

for (const conn of scene.connections ?? []) {
  if (!nodeMap.has(conn.from)) errors.push(`Conexión "${conn.id}": from "${conn.from}" no existe`);
  if (!nodeMap.has(conn.to)) errors.push(`Conexión "${conn.id}": to "${conn.to}" no existe`);
  if (conn.startFrame >= conn.endFrame) errors.push(`Conexión "${conn.id}": startFrame >= endFrame`);
}

for (const hl of scene.highlights ?? []) {
  const target = nodeMap.get(hl.targetId);
  if (!target) {
    errors.push(`Highlight: targetId "${hl.targetId}" no existe`);
    continue;
  }
  if (hl.subTarget && target.type === "db-table") {
    const cols = target.data?.columns ?? [];
    if (!cols.some((c) => c.name === hl.subTarget)) {
      errors.push(`Highlight en "${hl.targetId}": columna "${hl.subTarget}" no existe`);
    }
  }
}

if (errors.length > 0) {
  console.error("❌ Errores en scene.json:");
  for (const e of errors) console.error("  - " + e);
  process.exit(1);
}

console.log(`✅ Scene "${scene.id}" validada (${scene.nodes?.length ?? 0} nodos, ${scene.connections?.length ?? 0} conexiones, ${scene.highlights?.length ?? 0} highlights, ${scene.captions?.length ?? 0} captions).`);
