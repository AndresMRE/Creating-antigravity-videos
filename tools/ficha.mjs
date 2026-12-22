// Arquitech · FICHA RÁPIDA DE PLANTILLA O PERSONAJE (1 solo PNG)
// Uso:
//   npm run ficha -- db-table
//   npm run ficha -- char:host
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "path";
import fs from "fs";

const type = process.argv[2] ?? "db-table";
const safeName = type.replace(/[^a-zA-Z0-9_-]/g, "_");
const outDir = path.resolve("salidas/fichas");
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, `${safeName}.png`);

const serveUrl = await bundle({
  entryPoint: path.resolve("src/index.ts"),
  publicDir: path.resolve("public"),
});

try {
  const inputProps = { type };
  const comp = await selectComposition({
    serveUrl,
    id: "TemplatePreview",
    inputProps,
    chromiumOptions: { gl: "angle" },
  });
  await renderStill({
    composition: comp,
    serveUrl,
    frame: 15,
    output: outFile,
    inputProps,
    imageFormat: "png",
    scale: 0.5,
    chromiumOptions: { gl: "angle" },
  });
  console.log(`✅ Ficha generada: ${outFile}`);
} finally {
  fs.rmSync(serveUrl, { recursive: true, force: true });
}
process.exit(0);
