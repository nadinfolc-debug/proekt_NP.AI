import { createReadStream, existsSync, statSync } from "node:fs";
import { extname, join, resolve, sep } from "node:path";

const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif",
  ".ico": "image/x-icon", ".woff2": "font/woff2", ".mp4": "video/mp4", ".webm": "video/webm",
};
const TEXT = new Set([".html", ".js", ".css", ".json", ".svg", ".txt", ".xml"]);

function quality(header, encoding) {
  const entries = String(header || "").toLowerCase().split(",").map(part => {
    const [name, ...params] = part.trim().split(";");
    const q = params.find(p => p.trim().startsWith("q="));
    return [name, q === undefined ? 1 : Number(q.trim().slice(2))];
  });
  const value = entries.find(([name]) => name === encoding) ?? entries.find(([name]) => name === "*");
  return value && Number.isFinite(value[1]) && value[1] >= 0 && value[1] <= 1 ? value[1] : 0;
}

/** A single byte range. null means unsupported/ignored; false means unsatisfiable. */
function range(value, size) {
  if (!value || !/^bytes=/i.test(value) || value.includes(",")) return null;
  const match = /^bytes=(\d*)-(\d*)$/i.exec(value.trim());
  if (!match || (!match[1] && !match[2]) || size === 0) return false;
  let start, end;
  if (!match[1]) {
    const suffix = Number(match[2]);
    if (!Number.isSafeInteger(suffix) || suffix <= 0) return false;
    start = Math.max(0, size - suffix); end = size - 1;
  } else {
    start = Number(match[1]); end = match[2] ? Number(match[2]) : size - 1;
    if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start >= size || end < start) return false;
    end = Math.min(end, size - 1);
  }
  return { start, end };
}

/** Public build assets only. API, authentication and application storage are untouched. */
export function serveSite(req, res, pathname, distDir) {
  if (!existsSync(distDir)) return false;
  let relative;
  try { relative = decodeURIComponent(pathname).replace(/^\/+/, ""); } catch { return false; }
  if (relative.includes("..")) return false;
  const root = resolve(distDir);
  let file = resolve(root, relative);
  if (file !== root && !file.startsWith(root + sep)) return false;
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  if (!existsSync(file) || !statSync(file).isFile()) {
    if (/^(assets|media)\//.test(relative)) {
      res.writeHead(404, { "Content-Length": 0, "Cache-Control": "no-store" }); res.end(); return true;
    }
    file = existsSync(join(root,"shell.html")) ? join(root,"shell.html") : join(root, "index.html");
  }
  if (!existsSync(file)) return false;
  const original = statSync(file), extension = extname(file);
  const etag = `W/"${original.size.toString(16)}-${Math.trunc(original.mtimeMs).toString(16)}"`;
  const headers = {
    "Content-Type": TYPES[extension] || "application/octet-stream",
    "Cache-Control": extension === ".html" ? "no-cache" : "public, max-age=86400",
    "Last-Modified": original.mtime.toUTCString(), "ETag": etag,
    "X-Content-Type-Options": "nosniff",
  };
  if (TEXT.has(extension)) {
    headers.Vary = "Accept-Encoding";
    if (!req.headers.range) {
      const choices = [["br", ".br"], ["gzip", ".gz"]]
        .map(([name, suffix]) => ({ name, suffix, q: quality(req.headers["accept-encoding"], name) }))
        .filter(v => v.q > 0 && existsSync(file + v.suffix)).sort((a, b) => b.q - a.q);
      if (choices.length) { headers["Content-Encoding"] = choices[0].name; file += choices[0].suffix; }
    }
  }
  const tags = req.headers["if-none-match"];
  const modified = Date.parse(String(req.headers["if-modified-since"] || ""));
  const unchanged = tags
    ? String(tags).split(",").some(tag => tag.trim() === "*" || tag.trim().replace(/^W\//, "") === etag.replace(/^W\//, ""))
    : Number.isFinite(modified) && Math.floor(original.mtimeMs / 1000) <= Math.floor(modified / 1000);
  if ((req.method === "GET" || req.method === "HEAD") && unchanged) {
    res.writeHead(304, headers); res.end(); return true;
  }
  const size = statSync(file).size;
  if (!headers["Content-Encoding"]) headers["Accept-Ranges"] = "bytes";
  const ifRange = req.headers["if-range"];
  // A weak ETag cannot validate If-Range. Last-Modified dates can.
  const rangeAllowed = !ifRange || (!String(ifRange).includes('"') && Number.isFinite(Date.parse(ifRange))
    && Math.floor(original.mtimeMs / 1000) <= Math.floor(Date.parse(ifRange) / 1000));
  const part = req.method === "GET" && !headers["Content-Encoding"] && rangeAllowed ? range(req.headers.range, size) : null;
  if (part === false) {
    res.writeHead(416, { ...headers, "Content-Range": `bytes */${size}`, "Content-Length": 0 }); res.end(); return true;
  }
  const status = part ? 206 : 200;
  headers["Content-Length"] = part ? part.end - part.start + 1 : size;
  if (part) headers["Content-Range"] = `bytes ${part.start}-${part.end}/${size}`;
  res.writeHead(status, headers);
  if (req.method === "HEAD") { res.end(); return true; }
  const stream = createReadStream(file, part || undefined);
  stream.on("error", () => res.destroy());
  res.once("close", () => stream.destroy());
  stream.pipe(res);
  return true;
}
