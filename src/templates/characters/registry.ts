import host from "./host.json";
import hostDirector from "./host-director.json";
import musico1 from "./musico-1.json";
import musico2 from "./musico-2.json";
import musico3 from "./musico-3.json";
import mesero from "./mesero.json";
import chef from "./chef.json";
import chef2 from "./chef-2.json";
import type { Character2DConfig } from "./types";

export const CHARACTERS: Record<string, Character2DConfig> = {
  host: host as Character2DConfig,
  "host-director": hostDirector as Character2DConfig,
  "musico-1": musico1 as Character2DConfig,
  "musico-2": musico2 as Character2DConfig,
  "musico-3": musico3 as Character2DConfig,
  mesero: mesero as Character2DConfig,
  chef: chef as Character2DConfig,
  "chef-2": chef2 as Character2DConfig,
};

export const getCharacterConfig = (idOrConfig?: string | Partial<Character2DConfig>): Character2DConfig => {
  if (!idOrConfig) return CHARACTERS.host;
  if (typeof idOrConfig === "string") {
    return CHARACTERS[idOrConfig] ?? CHARACTERS.host;
  }
  return { ...CHARACTERS.host, ...idOrConfig };
};
