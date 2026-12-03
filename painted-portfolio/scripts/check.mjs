import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const root=path.resolve('dist');
const routes=JSON.parse(fs.readFileSync('design/routes.json','utf8'));
const broken=[];const titles=new Set();const paintings=new Set();
for(const route of routes){
 const target=path.join(root,route.route,'index.html');
 const html=fs.readFileSync(target,'utf8');
 const title=html.match(/<title>(.*?)<\/title>/)?.[1];
 assert(title&&!titles.has(title),'Missing or duplicate page title');titles.add(title);
 assert.equal((html.match(/<h1\b/g)||[]).length,1,'Each page needs one primary heading');
 assert(!/\bCGPA\b|href=.tel:/.test(html),'Private resume information found on '+route.route);
 assert(!/undefined|Lorem ipsum|TODO/.test(html),'Unfinished content on '+route.route);
 for(const label of ['Home','About','Skills','Work','Achievements','Contact'])assert(html.includes('>'+label+'</a>'),'Original navbar label missing');
 for(const match of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)){
   let local=path.join(root,decodeURIComponent(match[1]));
   if(fs.existsSync(local)&&fs.statSync(local).isDirectory())local=path.join(local,'index.html');
   if(!fs.existsSync(local)||!fs.statSync(local).size)broken.push([route.route,match[1]]);
 }
 assert(!paintings.has(route.art),'Each page should have a different painting');paintings.add(route.art);
}
assert.deepEqual(broken,[],'Broken local links or assets');
const css=fs.readFileSync('assets/site.css','utf8');
assert(css.includes('backdrop-filter:blur'),'Blurred material missing');
assert(fs.existsSync(path.join(root,'assets/shivtej-ghorpade-resume.pdf')),'Public resume missing');
console.log(`PASS: ${routes.length} routes, ${paintings.size} distinct paintings, original navbar, local links, assets and HTML privacy checks.`);
