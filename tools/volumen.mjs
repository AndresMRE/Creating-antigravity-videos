// Arquitech · NORMALIZADOR DE VOLUMEN (-16 LUFS)
import { spawnSync } from "child_process";
import fs from "fs";

const [entrada, salida] = process.argv.slice(2);
if (!entrada || !salida) {
  console.error("Uso: node tools/volumen.mjs entrada.mp4 salida.mp4");
  process.exit(1);
}

const probe = spawnSync(
  `npx remotion ffmpeg -hide_banner -i "${entrada}" -af volumedetect -f null NUL`,
  { shell: true, encoding: "utf8" },
);

const stderr = probe.stderr ?? "";
const hasAudio = /Audio:/i.test(stderr);

if (!hasAudio) {
  fs.renameSync(entrada, salida);
  console.log(`✅ Listo (sin pista de audio): ${salida}`);
  process.exit(0);
}

const r = spawnSync(
  `npx remotion ffmpeg -hide_banner -loglevel error -y -i "${entrada}" -c:v copy -af loudnorm=I=-16:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k -movflags +faststart "${salida}"`,
  { shell: true, stdio: "inherit" },
);
if (r.status !== 0) process.exit(r.status ?? 1);
fs.rmSync(entrada, { force: true });
console.log(`✅ Listo: ${salida} (sonido a -16 LUFS)`);
