import fs from "node:fs";
import path from "node:path";
import { brotliCompressSync, constants, gzipSync } from "node:zlib";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

function compressStaticAssets(directory: string) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) { compressStaticAssets(file); continue; }
    if (!/\.(?:js|css|svg|json|html|txt|xml)$/.test(entry.name)) continue;
    const source = fs.readFileSync(file);
    if (source.length < 1024) continue;
    const variants = [
      [".br", brotliCompressSync(source, { params: { [constants.BROTLI_PARAM_QUALITY]: 6 } })],
      [".gz", gzipSync(source, { level: 9 })],
    ] as const;
    for (const [suffix, compressed] of variants) {
      if (compressed.length < source.length * .9) fs.writeFileSync(file + suffix, compressed);
    }
  }
}

function publishExtras(mode: string): Plugin {
  let dist = path.resolve("dist");
  return {
    name: "publish-extras",
    apply: "build",
    configResolved(config) { dist = path.resolve(config.root, config.build.outDir); },
    closeBundle() {
      const index = path.join(dist, "index.html");
      if (fs.existsSync(index)) {
        fs.copyFileSync(index, path.join(dist, "404.html"));
      }
      if (mode !== "drafts") {
        fs.rmSync(path.join(dist, "media", "drafts"), { recursive: true, force: true });
        const mediaDir = path.join(dist, "media");
        if (fs.existsSync(mediaDir) && fs.readdirSync(mediaDir).length === 0) {
          fs.rmdirSync(mediaDir);
        }
      }
      if (fs.existsSync(dist)) compressStaticAssets(dist);
    },
  };
}

export default defineConfig(({ mode }) => ({
  base: mode === "gh" || process.env.GITHUB_PAGES === "true" ? "/proekt_NP.AI/" : "/",
  plugins: [react(), publishExtras(mode)],
  server: {
    port: 5173,
    proxy: {
      "/api": "http://127.0.0.1:8788",
    },
    watch: {
      ignored: ["**/public/media/**"],
    },
  },
  preview: {
    port: 4173,
  },
}));
