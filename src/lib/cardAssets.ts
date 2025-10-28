// lib/cardAssets.ts
type BaseKey = "braun" | "chlamy" | "chlo" | "phae" | "pico" | "thermo";

const BASE_TO_PATH: Record<BaseKey, { front: string; back: string }> = {
  braun:  { front: "/cards/braun_front.png",  back: "/cards/braun_back.png" },
  chlamy: { front: "/cards/chlamy_front.png", back: "/cards/chlamy_back.png" },
  chlo:  { front: "/cards/chlo_front.png",  back: "/cards/chlo_back.png" },
  phae:   { front: "/cards/phae_front.png",   back: "/cards/phae_back.png" },
  pico:   { front: "/cards/pico_front.png",   back: "/cards/pico_back.png" },
  thermo: { front: "/cards/thermo_front.png", back: "/cards/thermo_back.png" },
};

// Map normalized scientific names (and common misspellings) to your base keys.
const NAME_TO_BASE: Record<string, BaseKey> = {
  // Botryococcus braunii
  "botryococcus braunii": "braun",

  // Chlamydomonas reinhardtii
  "chlamydomonas reinhardtii": "chlamy",

  // Chlorella sorokiniana
  "chlorella sorokiniana": "chlo",

  // Phaeodactylum tricornutum (common) / triconutum (your text)
  "phaeodactylum tricornutum": "phae",
  "phaeodactylum triconutum": "phae",

  // Picochlorum renovo
  "picochlorum renovo": "pico",

  // Thermosynechococcus vestitus (plus a few typos)
  "thermosynechococcus vestitus": "thermo",
  "thermosynechococcus vestius": "thermo",
  "thermosynechococcus vestitus ": "thermo",
  "Thermosynechococcus vestitus": "thermo",
};

function normalize(s: string) {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/\s+/g, " ")
    .trim();
}

export function getCardPaths(scientificName: string) {
  const key = NAME_TO_BASE[normalize(scientificName)];
  if (!key) return null;
  return BASE_TO_PATH[key];
}