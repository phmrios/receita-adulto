// sw.js — guarda o site no aparelho para funcionar sem internet.
// Ao alterar qualquer arquivo, aumente o número da VERSAO.
const PREFIXO = "receita-adulto-";
const VERSAO = `${PREFIXO}v6`;

const ARQUIVOS = [
  "./",
  "index.html",
  "paginas/acls.html",
  "paginas/cad.html",
  "paginas/encaminhamento.html",
  "paginas/hidratacao.html",
  "css/style.css",
  "assets/icon.svg",
  "assets/icon-180.png",
  "assets/icon-512.png",
  "assets/manifest.webmanifest",
  "js/acls.js",
  "js/cad.js",
  "js/comum.js",
  "js/encaminhamento.js",
  "js/hidratacao.js",
  "js/main.js",
  "js/pagina.js",
  "js/receita.js",
  "js/ui.js",
  "data/catalogo.json",
  "data/guia.json",
  "data/modelos.json",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(VERSAO).then((cache) => cache.addAll(ARQUIVOS)));
  self.skipWaiting();
});

// Apaga só as versões antigas deste site.
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((nomes) =>
        Promise.all(nomes.filter((n) => n.startsWith(PREFIXO) && n !== VERSAO).map((n) => caches.delete(n))),
      )
      .then(() => self.clients.claim()),
  );
});

// Rede primeiro (para pegar doses atualizadas); se falhar, usa a cópia guardada.
self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || new URL(request.url).origin !== location.origin) return;
  event.respondWith(
    fetch(request)
      .then((resp) => {
        if (resp.ok) {
          const copia = resp.clone();
          event.waitUntil(caches.open(VERSAO).then((cache) => cache.put(request, copia)));
        }
        return resp;
      })
      .catch(async () => {
        const cache = await caches.open(VERSAO);
        return (await cache.match(request, { ignoreSearch: true })) ?? Response.error();
      }),
  );
});
