// Arquitech · FICHA RÁPIDA DE PLANTILLA (1 solo PNG)
// Uso: npm run ficha -- db-table
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "path";
import fs from "fs";

const type = process.argv[2] ?? "db-table";
const outDir = path.resolve("salidas/fichas");
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, `${type}.png`);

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
