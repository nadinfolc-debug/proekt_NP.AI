import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { brotliCompressSync, constants, gzipSync } from "node:zlib";
import { build, defineConfig, type Plugin } from "vite";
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
  let base="/";
  return {
    name: "publish-extras",
    apply: "build",
    configResolved(config) { dist = path.resolve(config.root, config.build.outDir);base=config.base; },
    async closeBundle() {
      const index = path.join(dist, "index.html");
      if (fs.existsSync(index)) {
        fs.copyFileSync(index, path.join(dist, "404.html"));
        fs.copyFileSync(index, path.join(dist, "shell.html"));
        const tools=path.resolve(".tools");fs.mkdirSync(tools,{recursive:true});
        const temporary=fs.mkdtempSync(path.join(tools,"prerender-"));
        try {
          await build({configFile:false,base,mode,envFile:false,plugins:[react()],logLevel:"error",
            build:{ssr:"src/prerender.tsx",outDir:temporary,emptyOutDir:false,copyPublicDir:false,minify:false}});
          const entry=fs.readdirSync(temporary).find(name=>/^prerender\.(?:m?js)$/.test(name));
          if(!entry)throw new Error("Homepage prerender entry missing");
          const module=await import(pathToFileURL(path.join(temporary,entry)).href);
          const markup=module.render().replace(/<link\b[^>]*rel="preload"[^>]*as="image"[^>]*>/g,"");
          if(!markup.includes('id="hero-title"'))throw new Error("Homepage copy missing");
          const cssFiles=fs.readdirSync(path.join(dist,"assets")).filter(name=>/^index-.*\.css$/.test(name));
          const css=cssFiles.map(name=>fs.readFileSync(path.join(dist,"assets",name),"utf8")).join("\n");
          const staticCss='#root[data-prerender] .scroll-reveal,#root[data-prerender] .scroll-reveal-item{opacity:1!important;transform:none!important}';
          const html=fs.readFileSync(index,"utf8")
            .replace(/<link\b[^>]*rel="stylesheet"[^>]*>/g,"")
            .replace('</head>',`<style>${css}${staticCss}</style></head>`)
            .replace('<div id="root"></div>',`<div id="root" data-prerender="true">${markup}</div>`);
          fs.writeFileSync(index,html);
        } finally {
          if(!path.resolve(temporary).startsWith(tools+path.sep+"prerender-"))throw new Error("Unsafe prerender cleanup path");
          fs.rmSync(temporary,{recursive:true,force:true});
        }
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
