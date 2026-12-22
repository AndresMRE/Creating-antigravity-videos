// Arquitech · RENDER FINAL VERSIONADO POR VIDEO
// Uso: npm run render -- <slug>
import { spawnSync } from "child_process";
import path from "path";
import fs from "fs";
import { leerVideoActivo } from "./videoActivo.mjs";

const slug = process.argv[2] ?? leerVideoActivo();
const outDir = path.resolve("salidas", slug);
fs.mkdirSync(outDir, { recursive: true });

const tmpMp4 = path.join(outDir, "_sin_volumen.mp4");
const finalMp4 = path.join(outDir, `${slug}.mp4`);

console.log(`🎬 Renderizando «${slug}» → ${finalMp4}`);
const r1 = spawnSync(
  `npx remotion render src/index.ts "${slug}" "${tmpMp4}" --gl=angle`,
  { shell: true, stdio: "inherit" },
);
if (r1.status !== 0) process.exit(r1.status ?? 1);

const r2 = spawnSync(
  `node tools/volumen.mjs "${tmpMp4}" "${finalMp4}"`,
  { shell: true, stdio: "inherit" },
);
if (r2.status !== 0) process.exit(r2.status ?? 1);
