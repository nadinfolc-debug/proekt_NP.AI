import test from "node:test";
import assert from "node:assert/strict";
import { createServer, request } from "node:http";
import { once } from "node:events";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve, sep } from "node:path";
import { gzipSync, brotliCompressSync, gunzipSync, brotliDecompressSync } from "node:zlib";
import { serveSite } from "./static-site.mjs";

test("public videos support progressive byte requests, caching and safe fallback", async () => {
  const directory=mkdtempSync(join(tmpdir(),"npai-static-"));
  const movie=Buffer.from("0123456789"),script=Buffer.from("const message='local delivery';\n".repeat(100));
  writeFileSync(join(directory,"movie.mp4"),movie);
  writeFileSync(join(directory,"index.html"),"<!doctype html><title>Site</title>");
  writeFileSync(join(directory,"main.js"),script);
  writeFileSync(join(directory,"main.js.gz"),gzipSync(script));
  writeFileSync(join(directory,"main.js.br"),brotliCompressSync(script));
  const server=createServer((req,res)=>{
    if(!serveSite(req,res,req.url.split("?")[0],directory)){res.writeHead(404);res.end();}
  });
  server.listen(0,"127.0.0.1");await once(server,"listening");
  const read=(path,headers={},method="GET")=>new Promise((resolveResult,reject)=>{
    const req=request({host:"127.0.0.1",port:server.address().port,path,headers,method},res=>{
      const chunks=[];res.on("data",chunk=>chunks.push(chunk));res.on("end",()=>resolveResult({status:res.statusCode,headers:res.headers,body:Buffer.concat(chunks)}));
    });req.on("error",reject);req.end();
  });
  try {
    const whole=await read("/movie.mp4");
    assert.equal(whole.status,200);assert.deepEqual(whole.body,movie);
    assert.equal(whole.headers["content-length"],"10");assert.equal(whole.headers["accept-ranges"],"bytes");
    assert.equal(whole.headers["content-type"],"video/mp4");
    for(const [range,body,contentRange] of [["bytes=0-0","0","bytes 0-0/10"],["bytes=2-5","2345","bytes 2-5/10"],["bytes=7-","789","bytes 7-9/10"],["bytes=-3","789","bytes 7-9/10"],["bytes=8-99","89","bytes 8-9/10"]]){
      const part=await read("/movie.mp4",{Range:range});
      assert.equal(part.status,206);assert.equal(part.body.toString(),body);assert.equal(part.headers["content-range"],contentRange);assert.equal(Number(part.headers["content-length"]),body.length);
    }
    for(const range of ["bytes=10-","bytes=5-3","bytes=-0","bytes=invalid"]){
      const bad=await read("/movie.mp4",{Range:range});assert.equal(bad.status,416);assert.equal(bad.headers["content-range"],"bytes */10");assert.equal(bad.body.length,0);
    }
    const multiple=await read("/movie.mp4",{Range:"bytes=0-1,4-5"});assert.equal(multiple.status,200);assert.deepEqual(multiple.body,movie);
    const head=await read("/movie.mp4",{},"HEAD");assert.equal(head.body.length,0);assert.equal(head.headers["content-length"],"10");
    const cached=await read("/movie.mp4",{"If-None-Match":whole.headers.etag});assert.equal(cached.status,304);assert.equal(cached.body.length,0);
    assert.equal((await read("/movie.mp4",{"If-Modified-Since":whole.headers["last-modified"]})).status,304);
    assert.equal((await read("/movie.mp4",{Range:"bytes=0-1","If-Range":whole.headers["last-modified"]})).status,206);
    assert.equal((await read("/movie.mp4",{Range:"bytes=0-1","If-Range":"Wed, 01 Jan 1997 00:00:00 GMT"})).status,200);
    const compressed=await read("/main.js",{"Accept-Encoding":"gzip, br"});assert.equal(compressed.headers["content-encoding"],"br");assert.deepEqual(brotliDecompressSync(compressed.body),script);assert.equal(Number(compressed.headers["content-length"]),compressed.body.length);
    const gzip=await read("/main.js",{"Accept-Encoding":"br;q=0.2, gzip;q=0.8"});assert.equal(gzip.headers["content-encoding"],"gzip");assert.deepEqual(gunzipSync(gzip.body),script);
    const plain=await read("/main.js",{"Accept-Encoding":"gzip;q=0, br;q=0"});assert.equal(plain.headers["content-encoding"],undefined);assert.deepEqual(plain.body,script);
    const spa=await read("/privacy");assert.equal(spa.status,200);assert.equal(spa.headers["cache-control"],"no-cache");
    writeFileSync(join(directory,"shell.html"),"<!doctype html><title>Application shell</title>");
    assert.match((await read("/admin")).body.toString(),/Application shell/);
    assert.match((await read("/")).body.toString(),/<title>Site/);
    assert.equal((await read("/media/missing.mp4")).status,404);
    assert.equal((await read("/%2e%2e/private.txt")).status,404);
  } finally {
    await new Promise(resolveClose=>server.close(resolveClose));
    assert.ok(resolve(directory).startsWith(resolve(tmpdir())+sep));
    rmSync(directory,{recursive:true,force:true});
  }
});
