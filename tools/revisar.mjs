// Arquitech · REVISIÓN AUTOMÁTICA EN 2 NIVELES (ahorro máximo de tokens)
// Uso:
//   npm run revisar -- <slug>         → Modo rápido: 16 puntos clave + informe.txt (0 tokens de visión si todo está bien)
//   npm run revisar -- <slug> --full  → Modo completo: matriz 6x6 (36 fotogramas) para inspección visual bajo demanda
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { spawnSync } from "child_process";
import path from "path";
import fs from "fs";
import { leerVideoActivo } from "./videoActivo.mjs";

const args = process.argv.slice(2);
const isFull = args.includes("--full");
const slug = args.find((a) => !a.startsWith("--")) ?? leerVideoActivo();

const outDir = path.resolve("salidas", slug, "revision");
const fotosDir = path.join(outDir, "fotos");
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(fotosDir, { recursive: true });

const totalCells = isFull ? 36 : 16;
const cols = isFull ? 6 : 4;
const rows = isFull ? 6 : 4;

console.log(`🔍 Revisión ${isFull ? "6x6 completa" : "4x4 rápida"} de «${slug}» (${totalCells} puntos)…`);
const serveUrl = await bundle({
  entryPoint: path.resolve("src/index.ts"),
  publicDir: path.resolve("public"),
});

const comp = await selectComposition({
  serveUrl,
  id: slug,
  chromiumOptions: { gl: "angle" },
});

const totalFrames = comp.durationInFrames;
const fps = comp.fps || 30;

const sampleFrames = [];
for (let i = 0; i < totalCells; i++) {
  const f = Math.min(
    totalFrames - 1,
    Math.round((i / (totalCells - 1)) * (totalFrames - 1)),
  );
  sampleFrames.push(f);
}

const logs = [];
const items = [];

for (let i = 0; i < sampleFrames.length; i++) {
  const frame = sampleFrames[i];
  const cellName = `cell-${String(i + 1).padStart(2, "0")}.jpg`;
  const cellFile = path.join(fotosDir, cellName);
  let frameLog = null;

  await renderStill({
    composition: comp,
    serveUrl,
    frame,
    output: cellFile,
    inputProps: { ...comp.defaultProps, revisar: true },
    imageFormat: "jpeg",
    jpegQuality: 78,
    scale: 0.3,
    chromiumOptions: { gl: "angle" },
    onBrowserLog: (l) => {
      if (l.text.startsWith("REVISION ")) {
        try {
          frameLog = JSON.parse(l.text.slice(9));
        } catch {
          // ignore
        }
      }
    },
  });

  const sec = (frame / fps).toFixed(1);
  const avisos = frameLog?.avisos ?? [];
  if (avisos.length > 0) {
    logs.push({ frame, sec, avisos });
  }
  const tag = frameLog?.label ? ` · ${frameLog.label}` : "";
  items.push({
    file: cellFile,
    name: cellName,
    frame,
    label: `#${String(i + 1).padStart(2, "0")} ${sec}s (f${frame})${tag}`,
    mal: avisos.length > 0,
  });
  process.stdout.write(`\rCapturados ${i + 1}/${totalCells} fotogramas`);
}

fs.rmSync(serveUrl, { recursive: true, force: true });

let txt = `REVISIÓN ${isFull ? "6x6" : "4x4"} · ${slug} · ${new Date().toLocaleString("es-ES")}\n`;
txt += `${totalCells} fotogramas analizados (duración total: ${(totalFrames / fps).toFixed(1)}s / ${totalFrames} frames).\n\n`;
if (logs.length === 0) {
  txt += "✅ Todo bien: 0 textos recortados, 0 nodos fuera de encuadre y 0 solapes críticos.\n";
} else {
  txt += `⚠️ Se detectaron avisos en ${logs.length} fotogramas:\n\n`;
  for (const entry of logs) {
    txt += `· f${entry.frame} (${entry.sec}s):\n`;
    for (const a of entry.avisos) {
      txt += `  - [${a.tipo}] ${a.que}\n`;
    }
  }
}

fs.writeFileSync(path.join(outDir, "informe.txt"), txt, "utf8");

let html = `<!doctype html><meta charset="utf-8"><title>Revisión · ${slug}</title><style>body{background:#0B0F19;color:#F8FAFC;font:14px system-ui;margin:20px}pre{background:#111827;padding:14px;border-radius:10px;white-space:pre-wrap}div.g{display:grid;grid-template-columns:repeat(${cols},180px);gap:10px}figure{margin:0}img{width:180px;border:2px solid #334155;border-radius:8px}figure.mal img{border-color:#F43F5E}figcaption{font-size:11px;color:#94A3B8;margin-top:4px}</style><h1>Revisión · ${slug}</h1><pre>${txt.replace(/</g, "&lt;")}</pre><div class="g">`;
for (const it of items) {
  html += `<figure class="${it.mal ? "mal" : ""}"><img src="fotos/${it.name}"><figcaption>${it.label}${it.mal ? " ⚠️" : ""}</figcaption></figure>`;
}
fs.writeFileSync(path.join(outDir, "hoja.html"), html + "</div>", "utf8");

const mosaicoPath = path.join(outDir, isFull ? "mosaico-6x6.png" : "mosaico-4x4.png");
if (process.platform === "win32") {
  const manifestPath = path.join(outDir, "_mosaico.json");
  fs.writeFileSync(manifestPath, JSON.stringify(items), "utf8");
  const ps = `
Add-Type -AssemblyName System.Drawing
$items = Get-Content -Raw -Encoding UTF8 '${manifestPath.replace(/'/g, "''")}' | ConvertFrom-Json
$cols = ${cols}
$rows = ${rows}
$cw = 180; $ch = 320; $pad = 10; $capH = 32
$W = $pad + $cols * ($cw + $pad)
$H = $pad + $rows * ($ch + $capH + $pad)
$bmp = New-Object System.Drawing.Bitmap($W, $H)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.Clear([System.Drawing.Color]::FromArgb(11, 15, 25))
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$font = New-Object System.Drawing.Font("Segoe UI", 8, [System.Drawing.FontStyle]::Bold)
$penOk = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(51, 65, 85), 2)
$penMal = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(244, 63, 94), 4)
for ($i = 0; $i -lt $items.Count; $i++) {
  $it = $items[$i]
  $c = $i % $cols
  $r = [Math]::Floor($i / $cols)
  $x = $pad + $c * ($cw + $pad)
  $y = $pad + $r * ($ch + $capH + $pad)
  $img = [System.Drawing.Image]::FromFile($it.file)
  $g.DrawImage($img, $x, $y, $cw, $ch)
  $img.Dispose()
  $g.DrawRectangle($(if ($it.mal) { $penMal } else { $penOk }), $x, $y, $cw, $ch)
  $brush = $(if ($it.mal) { [System.Drawing.Brushes]::Salmon } else { [System.Drawing.Brushes]::Gainsboro })
  $rect = New-Object System.Drawing.RectangleF($x, ($y + $ch + 3), $cw, $capH)
  $g.DrawString($it.label, $font, $brush, $rect)
}
$bmp.Save('${mosaicoPath.replace(/'/g, "''")}', [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $bmp.Dispose()
`;
  spawnSync("powershell", ["-NoProfile", "-Command", ps], { stdio: "inherit" });
  fs.rmSync(manifestPath, { force: true });
}

console.log("\n\n" + txt);
console.log(`Informe:  ${path.join(outDir, "informe.txt")}`);
if (fs.existsSync(mosaicoPath)) console.log(`Mosaico:  ${mosaicoPath}`);
console.log(`Hoja web: ${path.join(outDir, "hoja.html")}`);
process.exit(0);
