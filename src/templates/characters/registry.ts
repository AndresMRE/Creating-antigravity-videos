import host from "./host.json";
import type { Character2DConfig } from "./types";

export const CHARACTERS: Record<string, Character2DConfig> = {
  host: host as Character2DConfig,
};

export const getCharacterConfig = (idOrConfig?: string | Partial<Character2DConfig>): Character2DConfig => {
  if (!idOrConfig) return CHARACTERS.host;
  if (typeof idOrConfig === "string") {
    return CHARACTERS[idOrConfig] ?? CHARACTERS.host;
  }
  return { ...CHARACTERS.host, ...idOrConfig };
};
