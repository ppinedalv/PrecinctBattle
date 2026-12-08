// Precinct Battle offline cache. VERSION is rewritten by tools/build_mobile.py on every build.
<<<<<<< HEAD
const VERSION='4683dfca97';
=======
const VERSION='4683dfca97';
>>>>>>> parent of 878c12d (All lasers fire as short, very fast streak bolts (user reference clip, original look made in code): thin streak with a white-hot head and a coloured tail fading out behind, homing on the target, muzzle flash at launch, bright flash + spark shower + smoke on arrival. Boss tentacle arms: after the 1 s lock-on glow each fires a 3-bolt burst (0.07 s apart, red-orange, 300/s, a third of the damage per bolt, total unchanged, checked against walls from the arm tip on arrival). Green hover-bot lasers are green streaks (damage timing unchanged). Shared materials per colour, 5 draws per streak; the old instant beams (bossBeam, laserBeam mesh, travelling continuous bolt) removed. Headless: Dusk level 5 boss 21/21 bolts hit the mech, City hover bots firing green streaks, no errors. iPhone build rebuilt)
const CACHE='pb-'+VERSION;
const FILES=['./','index.html','manifest.json','vendor/three.module.js','vendor/addons/geometries/RoundedBoxGeometry.js',
  'vendor/addons/environments/RoomEnvironment.js','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png','music/dusk_dishonor.mp3'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(new URL(r.url).pathname.endsWith('version.txt'))return;   // always from the network: the app compares it to its own build to self-update
  // the game page: newest from the network when online, the saved copy when offline
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put('index.html',c));return res;})
    .catch(()=>caches.match('index.html',{ignoreSearch:true})));return;}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c));}return res;})));});
