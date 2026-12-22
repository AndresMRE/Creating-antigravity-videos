import { continueRender, delayRender, staticFile } from "remotion";
import type React from "react";

export const FONT_DISPLAY = "ArchivoBlackArq";
export const FONT_SANS = "ArchivoArq";
export const FONT_MONO = "JetBrainsMonoArq";

const FACES: [string, string, number][] = [
  [FONT_SANS, "archivo-400", 400],
  [FONT_SANS, "archivo-600", 600],
  [FONT_DISPLAY, "archivoblack-400", 400],
  [FONT_MONO, "jbmono-400", 400],
  [FONT_MONO, "jbmono-700", 700],
];

let loadedPromise: Promise<unknown> | null = null;

export const loadArqFonts = (): Promise<unknown> => {
  if (loadedPromise) return loadedPromise;
  if (typeof FontFace === "undefined" || typeof document === "undefined") {
    loadedPromise = Promise.resolve();
    return loadedPromise;
  }
  loadedPromise = Promise.all(
    FACES.map(async ([family, file, weight]) => {
      const face = new FontFace(
        family,
        `url(${staticFile(`fonts/${file}.woff2`)}) format("woff2")`,
        {
          weight: String(weight),
          style: "normal",
          display: "block",
        },
      );
      const loaded = await face.load();
      document.fonts.add(loaded);
      return loaded;
    }),
  );
  return loadedPromise;
};

export const useArqFonts = (react: typeof React): boolean => {
  const [ready, setReady] = react.useState(false);
  const [handle] = react.useState(() => delayRender("Cargando fuentes locales"));

  react.useEffect(() => {
    let active = true;
    loadArqFonts()
      .then(() => (typeof document !== "undefined" ? document.fonts.ready : undefined))
      .then(() => {
        if (active) setReady(true);
        continueRender(handle);
      })
      .catch(() => {
        if (active) setReady(true);
        continueRender(handle);
      });
    return () => {
      active = false;
    };
  }, [handle]);

  return ready;
};
