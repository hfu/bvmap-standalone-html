import "./style.css";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { convertStyleToSansSerif } from "./styleConverter.js";

const STYLE_URL = "https://gsi-cyberjapan.github.io/optimal_bvmap/style/std.json";

const statusEl = document.getElementById("status");

const setStatus = (text) => {
  if (statusEl) {
    statusEl.textContent = text;
  }
};

const boot = async () => {
  setStatus("fetching style…");
  const response = await fetch(STYLE_URL, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Style fetch failed: ${response.status}`);
  }
  const styleJson = await response.json();
  setStatus("converting style…");
  const convertedStyle = await convertStyleToSansSerif(styleJson);

  setStatus("initializing map…");
  const map = new maplibregl.Map({
    container: "map",
    style: convertedStyle,
    center: [139.767, 35.681],
    zoom: 11,
    hash: true
  });

  map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), "top-right");

  map.on("load", () => {
    setStatus("ready");
  });

  map.on("error", (event) => {
    const message = event?.error?.message ?? "Map error";
    setStatus(`error: ${message}`);
  });
};

boot().catch((error) => {
  console.error(error);
  setStatus(`error: ${error.message}`);
});
