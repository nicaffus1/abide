import {readdir,readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const files=['./','manifest.webmanifest','icon.svg','abide-app-180.png','abide-app-192.png','abide-app-512.png',...(await readdir('dist/assets')).map(x=>'assets/'+x)];
const hash=createHash('sha256').update('canonical-navigation-v2');
for(const f of files)hash.update(await readFile('dist/'+(f==='./'?'index.html':f)));
const name='abide-rooted-'+hash.digest('hex').slice(0,16);
await writeFile('dist/sw.js',`const CACHE=${JSON.stringify(name)},FILES=${JSON.stringify(files)};
const urls=FILES.map(x=>new URL(x,self.registration.scope).href);
async function clean(r){if(!r.redirected)return r;return new Response(await r.blob(),{status:r.status,statusText:r.statusText,headers:r.headers});}
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);for(const url of urls){const r=await fetch(url,{cache:'reload'});if(!r.ok)throw new Error('Precache failed: '+url);await c.put(url,await clean(r));}await self.skipWaiting();})()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('abide-rooted-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(!u.href.startsWith(self.registration.scope))return;if(e.request.mode==='navigate'){e.respondWith(caches.open(CACHE).then(c=>c.match(urls[0])).then(r=>r?clean(r):fetch(e.request)));return;}if(urls.includes(u.href))e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));});`);
