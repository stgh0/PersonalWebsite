import http from 'node:http';
import path from 'node:path';
import fs from 'node:fs';
const root=path.resolve('dist');
const port=Number(process.argv[2]||4173);
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2','.pdf':'application/pdf','.json':'application/json','.xml':'application/xml','.txt':'text/plain'};
const server=http.createServer((req,res)=>{
  const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  let target=path.resolve(root,'.'+pathname);
  if(!target.startsWith(root+path.sep)&&target!==root){res.writeHead(403);res.end();return;}
  try{
    if(fs.statSync(target).isDirectory()){
      if(!pathname.endsWith('/')){res.writeHead(301,{Location:pathname+'/'});res.end();return;}
      target=path.join(target,'index.html');
    }
  }catch{target=path.join(root,'404.html');res.statusCode=404;}
  res.setHeader('Content-Type',types[path.extname(target)]||'application/octet-stream');
  res.setHeader('Cache-Control','no-cache');
  fs.createReadStream(target).on('error',()=>{res.statusCode=500;res.end('Unable to load page');}).pipe(res);
});
server.listen(port,'127.0.0.1',()=>console.log('Portfolio preview: http://127.0.0.1:'+port));
process.on('SIGINT',()=>server.close(()=>process.exit()));
