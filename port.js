// Bare virtuelle spilladresser innenfor denne testbasen. Ingen nøkler eller
// dekrypterte filer legges på disk. En ny arbeider spør den åpne fanen på nytt.
const prefix = new URL('spill/', self.registration.scope).href;
const mime = {
  js: 'text/javascript', css: 'text/css', woff2: 'font/woff2', svg: 'image/svg+xml',
  avif: 'image/avif', png: 'image/png', webp: 'image/webp', json: 'application/json',
  bin: 'application/octet-stream',
};
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

const sessions = new Map();
function session(id) {
  if (sessions.has(id)) return sessions.get(id);
  const pending = new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Låst')), 5000);
    self.clients.matchAll({ type: 'window' }).then(windows => {
      for (const win of windows) {
        const channel = new MessageChannel();
        channel.port1.onmessage = ({ data }) => {
          clearTimeout(timer);
          resolve(data);
        };
        win.postMessage({ id }, [channel.port2]);
      }
    }).catch(reject);
  });
  sessions.set(id, pending);
  pending.catch(() => sessions.delete(id));
  return pending;
}

async function load(id, path) {
  const { key, paths } = await session(id);
  const hash = paths[path];
  if (!/^[a-f0-9]{64}$/.test(hash)) return new Response(null, { status: 404 });
  const blob = 'pakker/' + hash + '.bin';
  const res = await fetch(new URL(blob, self.registration.scope));
  if (!res.ok) return new Response(null, { status: res.status });
  const data = new Uint8Array(await res.arrayBuffer());
  const plain = await crypto.subtle.decrypt({
    name: 'AES-GCM', iv: data.subarray(0, 12), additionalData: new TextEncoder().encode(blob),
  }, key, data.subarray(12));
  return new Response(plain, { headers: {
    'Content-Type': mime[path.split('.').pop()], 'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  } });
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (!req.url.startsWith(prefix) || req.method !== 'GET' || req.mode === 'navigate') return;
  const [id, ...parts] = req.url.slice(prefix.length).split('?')[0].split('/');
  if (!/^[0-9a-f-]{36}$/.test(id)) return;
  event.respondWith(load(id, parts.join('/')).catch(() => new Response(null, { status: 403 })));
});
self.addEventListener('message', event => {
  if (event.data?.close) sessions.delete(event.data.close);
});
