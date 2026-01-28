# BVMap MLT Standalone HTML

MapLibre GL JS v5.11+ の「glyph 未指定時にシステムフォントを使用する」挙動を前提に、
国土地理院 Optimal BVMap のスタイルを sans-serif / glyph 非依存へ変換し、
Vite で単一 HTML として配布できるスタンドアロン Web 地図を生成します。

## 目的

- フォント配布・glyph 配信への依存を排除
- MapLibre 標準挙動を最大限活用
- 1ファイル＝1成果物という配布単位を徹底

## 構成

- ソース: src/
- ビルド成果物: docs/
- GitHub Pages: docs/ を公開
- タスク: Justfile

## 使い方

### 開発

- `just dev`

### ビルド（単一 HTML 生成）

- `just build`

生成物: docs/index.html

### プレビュー

- `just preview`

## 実装概要

- 取得元スタイル: https://gsi-cyberjapan.github.io/optimal_bvmap/style/std.json
- 変換内容:
  - `glyphs` の削除
  - 全 `layout.text-font` を `"sans-serif"` に置換

## PMTiles 対応

Optimal BVMap は `pmtiles://` スキームを使用するため、MapLibre のプロトコル拡張として
PMTiles を登録しています。実装は [src/main.js](src/main.js) を参照してください。

スタイル変換実装は src/styleConverter.js にあります。

## Vite + MLT/MapLibre 対応の注意

MLT (MapLibre Tile) 対応タイルを利用する場合、Vite のバンドル設定で `build.target` および `optimizeDeps.esbuildOptions.target` を `es2022` 以上に指定する必要があります。

これを指定しないと、`__publicField is not defined` などのエラーが発生します。

本リポジトリの [vite.config.js](vite.config.js) では、下記のように設定しています:

```js
  optimizeDeps: {
    // ...
    esbuildOptions: {
      target: "es2022"
    }
  },
  build: {
    // ...
    target: "es2022",
  }
```

MapLibre GL JS の最新版と組み合わせてご利用ください。

## ライセンス

CC0-1.0
