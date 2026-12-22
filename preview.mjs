import http from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {resolve,extname,sep,join} from 'node:path';
const root=resolve('dist');
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.webp':'image/webp','.xml':'application/xml; charset=utf-8','.txt':'text/plain; charset=utf-8'};
http.createServer(async(req,res)=>{try{let reqPath=decodeURIComponent(new URL(req.url,'http://localhost').pathname);reqPath=reqPath.replace(/^\/favorit-shopee(?=\/|$)/,'')||'/';let filePath=resolve(root,'.'+reqPath.replace(/\/$/,'/index.html'));if(filePath!==root&&!filePath.startsWith(root+sep)){res.writeHead(403);res.end();return;}const info=await stat(filePath).catch(()=>null);if(info&&info.isDirectory())filePath=join(filePath,'index.html');const bytes=await readFile(filePath);res.writeHead(200,{'Content-Type':types[extname(filePath)]||'application/octet-stream'});res.end(bytes);}catch{res.writeHead(404,{'Content-Type':'text/html; charset=utf-8'});res.end(await readFile(resolve(root,'404.html')));}}).listen(4173,'127.0.0.1',()=>console.log('Local: http://127.0.0.1:4173/favorit-shopee/'));
