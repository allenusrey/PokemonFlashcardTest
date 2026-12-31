// Change the version whenever you update any file
const CACHE = 'pokemonflashcards-v1';

const FILES = [
	'./',
	'index.html',
	'app.js',
	'home.js',
	'pokedex.js',
	'flash.js',
	'results.js',
	'quiz.js',
	'nationaldex.js',
	'manifest.json',
	'spritesheet.png',
	'icon.png'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(FILES);
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(k => k.startsWith('pokemonflashcards-') && k !== CACHE)
      .map(k => caches.delete(k)));
  })());
});

// Cache first, network only if the file isn't saved
self.addEventListener('fetch', event => {
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const saved = await cache.match(event.request, { ignoreSearch: true });
    return saved || fetch(event.request);
  })());
});