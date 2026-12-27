/*
 * Service worker de My Finance Pilot.
 *
 * Il ne met en cache que les fichiers de l'application, pour l'ouvrir hors
 * connexion. Il ne voit jamais les données financières, qui restent dans la base
 * locale du navigateur. La liste des fichiers est ajoutée à la construction.
 */
const VERSION = "1b88dcfcd511";
const FILES = ["assets/AnalysisPage-CtHo46DF.js","assets/Area-DcZjKTgc.js","assets/b612-latin-400-normal-JZn14utl.woff2","assets/b612-latin-700-normal-B9geDliz.woff2","assets/BalanceChart-BuFTF5Ed.js","assets/BudgetPage-DCWCS1_1.js","assets/CartesianChart-C2LjLzzP.js","assets/chart-kit-Cxz1ozm_.js","assets/CompareView-CFLdpmab.js","assets/DashboardCharts-BHrNaaeD.js","assets/ErrorBarContext-DOvboTcS.js","assets/ExtraIncomeView-XFTJq8oc.js","assets/GoalsPage-CTJjHyRY.js","assets/hanken-grotesk-latin-ext-wght-normal-dVlIs5W7.woff2","assets/hanken-grotesk-latin-wght-normal-BBq6WAQ2.woff2","assets/IncomeExpenseChart-DClbwt8v.js","assets/index-B_YQ8A-0.css","assets/index-BtCKb-67.js","assets/ProjectionChart-B36x4rxV.js","assets/RankedBars-BmpwX0sZ.js","assets/reports-DxqLmhAS.js","assets/ReportsView-0z2g0FpQ.js","assets/SegmentedBar-BzvIVZeC.js","assets/SettingsPage-CkS6fVQo.js","assets/share-file-CKwhumRl.js","assets/SimulatorView-BEa4UD-K.js","assets/TransactionsPage-CRKKHwVM.js","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","icons/icon.svg","index.html","manifest.webmanifest","theme-init.js"];
const CACHE_PREFIX = 'my-finance-pilot-';
const CACHE = CACHE_PREFIX + VERSION;

const scopeUrl = (path) => new URL(path, self.registration.scope).href;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      // « reload » ignore le cache HTTP : tous les fichiers viennent de la même version.
      cache.addAll(FILES.map((path) => new Request(scopeUrl(path), { cache: 'reload' }))),
    ),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE).map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    // La navigation interne passe par le fragment d'URL : une seule page à servir.
    event.respondWith(
      caches.open(CACHE).then(async (cache) => (await cache.match(scopeUrl('index.html'))) || fetch(request)),
    );
    return;
  }
  event.respondWith(caches.open(CACHE).then(async (cache) => (await cache.match(request)) || fetch(request)));
});
