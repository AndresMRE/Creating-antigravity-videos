// Arquitech · RENDER FINAL VERSIONADO POR VIDEO
// Uso:
//   npm run render -- <slug>               → Renderiza y normaliza audio a -16 LUFS
//   npm run render -- <slug> --sin-filtros → Renderiza directo sin aplicar filtros/normalización al audio
import { spawnSync } from "child_process";
import path from "path";
import fs from "fs";
import { leerVideoActivo } from "./videoActivo.mjs";

const args = process.argv.slice(2);
const flagSinFiltros = args.includes("--sin-filtros") || args.includes("--raw-audio");
const slug = args.find((a) => !a.startsWith("--")) ?? leerVideoActivo();

const scenePath =
  slug === "example-db-video"
    ? path.resolve("src/data/example-db-video.json")
    : path.resolve("src/data/videos", slug, "scene.json");

let skipFiltersInScene = false;
if (fs.existsSync(scenePath)) {
  try {
    const scene = JSON.parse(fs.readFileSync(scenePath, "utf8"));
    skipFiltersInScene = scene?.audio?.skipFilters === true;
  } catch {
    // ignore
  }
}

const skipFilters = flagSinFiltros || skipFiltersInScene;
const outDir = path.resolve("salidas", slug);
fs.mkdirSync(outDir, { recursive: true });

const tmpMp4 = path.join(outDir, "_sin_volumen.mp4");
const finalMp4 = path.join(outDir, `${slug}.mp4`);
const renderTarget = skipFilters ? finalMp4 : tmpMp4;

const renderFlags = [
  "--gl=angle",
  "--codec=h264",
  "--image-format=png",
  "--pixel-format=yuv420p",
  "--color-space=bt709",
  "--crf=16",
  "--x264-preset=slow",
].join(" ");

console.log(
  `🎬 Renderizando «${slug}» → ${finalMp4}${skipFilters ? " (sin filtros de audio)" : " (con normalización -16 LUFS)"} [TikTok HD: PNG + BT.709 + yuv420p + CRF 16]`,
);
const r1 = spawnSync(
  `npx remotion render src/index.ts "${slug}" "${renderTarget}" ${renderFlags}`,
  { shell: true, stdio: "inherit" },
);
if (r1.status !== 0) process.exit(r1.status ?? 1);

if (skipFilters) {
  console.log(`✅ Listo (audio original respetado, sin filtros): ${finalMp4}`);
  process.exit(0);
}

const r2 = spawnSync(
  `node tools/volumen.mjs "${tmpMp4}" "${finalMp4}"`,
  { shell: true, stdio: "inherit" },
);
if (r2.status !== 0) process.exit(r2.status ?? 1);
