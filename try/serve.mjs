/* throwaway: serves site/ with gzip, the way GitHub Pages does */
import{createServer}from'node:http';import{readFile}from'node:fs/promises';import{gzipSync}from'node:zlib';import{extname,join}from'node:path';
const T={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.woff2':'font/woff2','.webmanifest':'application/manifest+json'};
createServer(async(q,a)=>{let p=decodeURIComponent(new URL(q.url,'http://x').pathname);if(p.endsWith('/'))p+='index.html';
  try{let b=await readFile(join('site',p));const ty=T[extname(p)]||'application/octet-stream',h={'content-type':ty,'cache-control':'max-age=600'};
    if(/text|json|svg|manifest/.test(ty)&&/gzip/.test(q.headers['accept-encoding']||'')){b=gzipSync(b);h['content-encoding']='gzip'}a.writeHead(200,h);a.end(b)}catch{a.writeHead(404);a.end()}}).listen(8123);
