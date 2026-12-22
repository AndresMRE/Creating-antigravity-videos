import fs from "fs";
import path from "path";

export const leerVideoActivo = () => {
  const txt = fs.readFileSync(path.resolve("src/data/videos/index.ts"), "utf8");
  const m = txt.match(/VIDEO_ACTIVE_DEFAULT\s*=\s*["']([^"']+)["']/);
  if (!m) throw new Error("No se encontró VIDEO_ACTIVE_DEFAULT en src/data/videos/index.ts");
  return m[1];
};
