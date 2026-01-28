import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

export default defineConfig({
  root: "src",
  base: "./",
  plugins: [viteSingleFile()],
  optimizeDeps: {
    include: [
      "@maplibre/mbtiles",
      "@maplibre/mbtiles/dist/esm/index.js"
    ],
    esbuildOptions: {
      target: "es2022"
    }
  },
  build: {
    outDir: "../docs",
    emptyOutDir: true,
    sourcemap: false,
    cssCodeSplit: false,
    assetsInlineLimit: 10_000_000,
    target: "es2022",
    commonjsOptions: {
      include: [/node_modules/]
    },
    rollupOptions: {
      output: {
        inlineDynamicImports: true
      }
    }
  }
});
