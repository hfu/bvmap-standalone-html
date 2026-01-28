const DEFAULT_TEXT_FONT = ["sans-serif"];
const TILE_JSON_URL = "https://tunnel.optgeo.org/martin/bvmap-overdrive";

const isPlainObject = (value) =>
  value !== null && typeof value === "object" && !Array.isArray(value);

const cloneDeep = (value) => {
  if (Array.isArray(value)) {
    return value.map(cloneDeep);
  }
  if (isPlainObject(value)) {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, cloneDeep(v)]));
  }
  return value;
};

const normalizeTextFont = (layout) => {
  if (!layout || typeof layout !== "object") {
    return layout;
  }
  const next = { ...layout };
  if ("text-font" in next) {
    next["text-font"] = DEFAULT_TEXT_FONT;
  }
  return next;
};

const replaceTilesWithOverdrive = async (sources) => {
  if (!sources || typeof sources !== "object") {
    return sources;
  }

  const tileJsonResponse = await fetch(TILE_JSON_URL);
  if (!tileJsonResponse.ok) {
    console.warn(`Failed to fetch tile.json: ${tileJsonResponse.status}`);
    return sources;
  }

  const tileJson = await tileJsonResponse.json();
  console.log("Fetched TileJSON:", tileJson);
  const overrideTiles = tileJson.tiles;

  if (!Array.isArray(overrideTiles) || overrideTiles.length === 0) {
    console.warn("No tiles found in tile.json");
    return sources;
  }

  console.log("Override tiles:", overrideTiles);

  const nextSources = { ...sources };
  for (const [key, source] of Object.entries(nextSources)) {
    if (source && typeof source === "object" && source.type === "vector" && Array.isArray(source.tiles)) {
      console.log(`Replacing tiles for source "${key}"`);
      nextSources[key] = {
        ...source,
        tiles: overrideTiles,
        encoding: "mlt",
        format: "pbf"
      };
    }
  }

  console.log("Updated sources:", nextSources);
  return nextSources;
};

export const convertStyleToSansSerif = async (styleJson) => {
  const style = cloneDeep(styleJson);

  if ("glyphs" in style) {
    delete style.glyphs;
  }

  if (style.sources) {
    style.sources = await replaceTilesWithOverdrive(style.sources);
  }

  if (Array.isArray(style.layers)) {
    style.layers = style.layers.map((layer) => {
      if (!layer || typeof layer !== "object") {
        return layer;
      }
      const next = { ...layer };
      if (next.layout) {
        next.layout = normalizeTextFont(next.layout);
      }
      return next;
    });
  }

  return style;
};
