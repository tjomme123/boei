// BOEI Games is verhuisd naar https://boeigames.github.io/.
// Deze service worker vervangt die van de oude app: oude cache weg, zichzelf weg, pagina's opnieuw laden.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('boei-')) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) { try { await c.navigate(c.url); } catch (_) {} }
})()));
