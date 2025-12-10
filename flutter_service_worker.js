'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {".git/COMMIT_EDITMSG": "6c45685e0b3f604297bcf54b11f55c9f",
".git/config": "b4a78197b3d50a170ea6044ace51360f",
".git/description": "a0a7c3fff21f2aea3cfa1d0316dd816c",
".git/FETCH_HEAD": "d41d8cd98f00b204e9800998ecf8427e",
".git/HEAD": "cf7dd3ce51958c5f13fece957cc417fb",
".git/hooks/applypatch-msg.sample": "ce562e08d8098926a3862fc6e7905199",
".git/hooks/commit-msg.sample": "579a3c1e12a1e74a98169175fb913012",
".git/hooks/fsmonitor-watchman.sample": "a0b2633a2c8e97501610bd3f73da66fc",
".git/hooks/post-update.sample": "2b7ea5cee3c49ff53d41e00785eb974c",
".git/hooks/pre-applypatch.sample": "054f9ffb8bfe04a599751cc757226dda",
".git/hooks/pre-commit.sample": "5029bfab85b1c39281aa9697379ea444",
".git/hooks/pre-merge-commit.sample": "39cb268e2a85d436b9eb6f47614c3cbc",
".git/hooks/pre-push.sample": "2c642152299a94e05ea26eae11993b13",
".git/hooks/pre-rebase.sample": "56e45f2bcbc8226d2b4200f7c46371bf",
".git/hooks/pre-receive.sample": "2ad18ec82c20af7b5926ed9cea6aeedd",
".git/hooks/prepare-commit-msg.sample": "2b5c047bdb474555e1787db32b2d2fc5",
".git/hooks/push-to-checkout.sample": "c7ab00c7784efeadad3ae9b228d4b4db",
".git/hooks/sendemail-validate.sample": "4d67df3a8d5c98cb8565c07e42be0b04",
".git/hooks/update.sample": "647ae13c682f7827c22f5fc08a03674e",
".git/index": "bed3998c899626f11e8f5cd8c30e0da5",
".git/info/exclude": "036208b4a1ab4a235d75c181e685e5a3",
".git/logs/HEAD": "4bc4c0292e1a08962a7ff8b2ef19d670",
".git/logs/refs/heads/main": "0bf730d0da3e272195f937fed7f86c85",
".git/logs/refs/remotes/origin/main": "bdf588eaa105bfad748f5015d4c79ac6",
".git/objects/00/a670b54118cbadd4b308c650ace9cc13e449fe": "37d1baa9c82fea3a5836904d8fe8c8c5",
".git/objects/02/1d4f3579879a4ac147edbbd8ac2d91e2bc7323": "9e9721befbee4797263ad5370cd904ff",
".git/objects/1c/be818599fb6e4daab46702b7884b968f83d6fd": "c308af898ef94fff97bbbffb960d4b39",
".git/objects/1d/2fd39b9e1387d5811a14e64ff294ad56daa1c7": "d3be7dc733226ece81e8671fdc7e1e7a",
".git/objects/20/3a3ff5cc524ede7e585dff54454bd63a1b0f36": "4b23a88a964550066839c18c1b5c461e",
".git/objects/29/f22f56f0c9903bf90b2a78ef505b36d89a9725": "e85914d97d264694217ae7558d414e81",
".git/objects/31/f088f0eb2e23e7c396bf91600261964f63c51b": "51987c28c61673ca210d02ae9f203cbf",
".git/objects/32/916c6c86a2db7c11a48dccfff1de2c076ed57b": "821a86a92085f64f14bd989a4a8717c8",
".git/objects/36/ff4b78983dd63b2583333b5b26339ae63f86d6": "47c57626056f7c255acac81d2d2b7351",
".git/objects/38/2611ef500bce9679c95fcd5f87f9d4a545a422": "6b24803504d84507e418b5101567c5d3",
".git/objects/3e/4efcb9996e3b457c5e3ae48c349fa0eb428909": "1b128079499dc144cdc61d8563d37abc",
".git/objects/48/0da966024e53d1c9f12a238b3276d58571873d": "5e1c4b8f7ab19e68150468462ea734e3",
".git/objects/4d/bf9da7bcce5387354fe394985b98ebae39df43": "534c022f4a0845274cbd61ff6c9c9c33",
".git/objects/4f/40dabe4430b4d7288c6ae92d8fc3e17cf8e410": "7c1843130f2c3787540ded5445c7793a",
".git/objects/4f/fbe6ec4693664cb4ff395edf3d949bd4607391": "2beb9ca6c799e0ff64e0ad79f9e55e69",
".git/objects/55/b218a4c4c6fc5eacae1e93d2076cdc3a363435": "0de754564171fb70ef60945c5ce9655e",
".git/objects/5c/8f7287fea17962a97dc7f9530a3a475d9fdf20": "cdfbc5fe4ec155224e723d74df0ef262",
".git/objects/5d/be5606b0dd7ad5e14a586aa61908feed5f6ca5": "aff1ac13e8cdeb6534a5095eff3f1752",
".git/objects/66/248d77399593c43c867581e37a5517a3f41e1d": "031350459e8e7ae3734ed9fa2df5b1c9",
".git/objects/6b/9862a1351012dc0f337c9ee5067ed3dbfbb439": "85896cd5fba127825eb58df13dfac82b",
".git/objects/6b/d06091bb5660a6fef094856b6f967c9bd51383": "66ba44883c54b6c4b3dca9b936e4ed97",
".git/objects/70/5db5ed61105b818b9d7119b603fa41241b70ab": "5445d6d5f6434d8b676dbd48ea8217ee",
".git/objects/72/462806b2e00c61369b014cf4f547aaea215d07": "029df578502a85ae0706c41233ea8f97",
".git/objects/75/6e500360c8e37e7b93c7f965dc73ac5af8d135": "a7f9c5325c7365392895103d3a7e1b8f",
".git/objects/7a/6c1911dddaea52e2dbffc15e45e428ec9a9915": "f1dee6885dc6f71f357a8e825bda0286",
".git/objects/7c/1acbbd7ae0104411dd2df0549cc39a3cd20735": "efba5b48e93befc86455c3ae8dae3242",
".git/objects/7d/c143715aa239e47a6d436a86d1ed588e3aca16": "80ca293fb926ec3ff8edf40d6174f551",
".git/objects/82/c20dda0d632f3c4b5896f7645c4e4dc4ca02d0": "11b89429037ea0b359cd13325f2edeb0",
".git/objects/87/eabb4f9599ee98fd184d2deb9d1dc388a83b73": "c0bc7a8272888e4dfa458c587ce109e7",
".git/objects/88/cfd48dff1169879ba46840804b412fe02fefd6": "e42aaae6a4cbfbc9f6326f1fa9e3380c",
".git/objects/8a/13c6b10954e9662c8fb5b4b815ecc84ef20e12": "a0b9ae07bf516a03a9637b2f1437ca0f",
".git/objects/8a/aa46ac1ae21512746f852a42ba87e4165dfdd1": "1d8820d345e38b30de033aa4b5a23e7b",
".git/objects/8d/91ba5b592deb9fe264d00e35bade0d1b83536d": "4d7f873dbdb91d6ed3dcdaab67392f28",
".git/objects/8e/bbc0bed11c9fd662c7ffa1d2be72e11f29130a": "a4362b5cccfaef7c25e83e0fe6a63fa0",
".git/objects/93/2b5f95935c81e622e4fd4b3f7c27e90bf8360d": "7e99545b54511be8c69fd016bbd49a87",
".git/objects/93/3a1b1967635b1ec5b3c826af64babc119487d9": "0d9502d9855dfed4eea766bdb70485e1",
".git/objects/93/3b731c32f73c5cd3d61efec897a72a7d8bd03a": "939cc289a4d482e1da6fe5f5dcd7115e",
".git/objects/98/0d49437042d93ffa850a60d02cef584a35a85c": "8e18e4c1b6c83800103ff097cc222444",
".git/objects/9b/3ef5f169177a64f91eafe11e52b58c60db3df2": "91d370e4f73d42e0a622f3e44af9e7b1",
".git/objects/9e/3b4630b3b8461ff43c272714e00bb47942263e": "accf36d08c0545fa02199021e5902d52",
".git/objects/a3/266f7f44e99eb922f11fbe31cbf80c96194964": "562544ad4c6f40fc72bbd5b997be673f",
".git/objects/a4/479ffdca5b8ecb8e84136e4d06bb1a96f5975b": "523a3ffe8f8ad8c5a496932a450592b1",
".git/objects/b1/b3ca9c5ded2d5f95d667e3540009cb74ed2553": "91ba13716370decbdc1086c6995a06af",
".git/objects/b6/b8806f5f9d33389d53c2868e6ea1aca7445229": "b14016efdbcda10804235f3a45562bbf",
".git/objects/b7/49bfef07473333cf1dd31e9eed89862a5d52aa": "36b4020dca303986cad10924774fb5dc",
".git/objects/b7/900980fa735d870ebd4b504a00f397e2accb3a": "4912f7e21f65849ce552c55c26d06627",
".git/objects/b9/2a0d854da9a8f73216c4a0ef07a0f0a44e4373": "f62d1eb7f51165e2a6d2ef1921f976f3",
".git/objects/bc/24c3986b56aaabf9d703c00180257a4abf0445": "77b88ea347cf431712c31d0bd41c59e0",
".git/objects/bd/64e326b3403bbacaf515881f7500da78ea4f58": "eb9ca612697183d3a137cb2adea52d86",
".git/objects/be/6746bf05e4b47d488c7dd711c168e48cdafc6d": "5e377526639faee3513e22c01f7d427d",
".git/objects/c4/016f7d68c0d70816a0c784867168ffa8f419e1": "fdf8b8a8484741e7a3a558ed9d22f21d",
".git/objects/c8/de3aeab6981c55fe12f58adf4be851abca9b28": "23a5db87dcc9b40f0a12998a881544bf",
".git/objects/ca/3bba02c77c467ef18cffe2d4c857e003ad6d5d": "316e3d817e75cf7b1fd9b0226c088a43",
".git/objects/cc/8a11df900ef9feafff857bf32f05f434b9ad96": "089981b14f80828ecb647dbe931eb44c",
".git/objects/cd/a750da08d1198d656b9776885eb62a1f35aa98": "a033bdb89d91b182128b37ef9057790e",
".git/objects/d1/9d852071c24997e216744c4ee1d15cc6d1d9a3": "7ff2404b7487983f5357c7efbe58e5cc",
".git/objects/d2/3abd2ff74a42a19ec133e2045df14f954ccacd": "885c63bacd86c1beffab63734fab07aa",
".git/objects/d4/3532a2348cc9c26053ddb5802f0e5d4b8abc05": "3dad9b209346b1723bb2cc68e7e42a44",
".git/objects/d6/9c56691fbdb0b7efa65097c7cc1edac12a6d3e": "868ce37a3a78b0606713733248a2f579",
".git/objects/da/676cfb8b99c9bac1092f6522d48a4d288876de": "bb4f3e8adcb0058ef6d8038b13149e86",
".git/objects/df/fa05176eb16763d5aa45f283fc578b7291d5d8": "24329e62f5da28e6498b1aac561184ad",
".git/objects/e2/7fc2b32e53147b7ba4442026c6a57c6b152887": "6a649a9010d244ffaee2699486f3e4da",
".git/objects/e3/e9ee754c75ae07cc3d19f9b8c1e656cc4946a1": "14066365125dcce5aec8eb1454f0d127",
".git/objects/e9/94225c71c957162e2dcc06abe8295e482f93a2": "2eed33506ed70a5848a0b06f5b754f2c",
".git/objects/e9/caf2f68e233967bea1c5b90d8e329311f7cacf": "24bbff75b63868fccda6526c440f089e",
".git/objects/ea/b827ea6212ba93b6fedd5c857237fd5559bb4e": "c8536164f3e2c33492f45f77f0e8b2d3",
".git/objects/eb/9b4d76e525556d5d89141648c724331630325d": "37c0954235cbe27c4d93e74fe9a578ef",
".git/objects/ed/b55d4deb8363b6afa65df71d1f9fd8c7787f22": "886ebb77561ff26a755e09883903891d",
".git/objects/ed/d990a6b4a972cc2a0a4df30efc171244d37fe2": "404db3c3f07afc16a33b1b586b253d95",
".git/objects/ee/70ba865f3e221b2e06ef99526c01be24365f65": "e94da51421a932ca185aa51c04efae0f",
".git/objects/f2/04823a42f2d890f945f70d88b8e2d921c6ae26": "6b47f314ffc35cf6a1ced3208ecc857d",
".git/objects/f5/72b90ef57ee79b82dd846c6871359a7cb10404": "e68f5265f0bb82d792ff536dcb99d803",
".git/objects/f9/7471126e2f215a88ca1aac44bc56d1868c50a2": "853bf2a7aa8059ab1474afd87ca4da30",
".git/objects/fe/3b987e61ed346808d9aa023ce3073530ad7426": "dc7db10bf25046b27091222383ede515",
".git/refs/heads/main": "f8f04fc0f2f55952d7e56aa0c3dc82d2",
".git/refs/remotes/origin/main": "f8f04fc0f2f55952d7e56aa0c3dc82d2",
"assets/AssetManifest.bin": "f5874e64fc85bf2a552dc0e7244b8de1",
"assets/AssetManifest.bin.json": "93e86bed9bdac0bc25a33dd6a7da11be",
"assets/AssetManifest.json": "fda014636664a83bc139c3bd4b8a19cb",
"assets/assets/images/aboutwall.jpg": "e48dcfd8f0be1c559008b8f0d1198852",
"assets/assets/images/instaimage/instagram.png": "dd11ddd0687dc1e8ae9836f6937ce4ee",
"assets/assets/images/instaimage/w1.png": "7c499e9a8493654e45bf0d591a64cb7a",
"assets/assets/images/instaimage/w10.png": "7fe983c56b69dcaea5916259ca4e28cd",
"assets/assets/images/instaimage/w2.png": "7e60ca1a488f731b02ecaa1b9b545998",
"assets/assets/images/instaimage/w3.png": "8cc8b79d7cce8dc77a3e2d4cd687a999",
"assets/assets/images/instaimage/w4.png": "a697afe83c4e031dfa2678165521ea10",
"assets/assets/images/instaimage/w5.png": "d61250df43f25fccaa29fca5addf48c5",
"assets/assets/images/instaimage/w6.png": "81520401b4a788d0193bb9f70b4e133c",
"assets/assets/images/instaimage/w7.png": "6cd949fac803b86e4ac199614cbf063f",
"assets/assets/images/instaimage/w8.png": "2ac9b554a2873bbc91602861c6a8d337",
"assets/assets/images/instaimage/w9.png": "e51d37fbabf2ff98170129f747b32423",
"assets/assets/images/instaimage/wall1.jpg": "10c70e4668bce25cea8aafcac416dfc6",
"assets/assets/images/instaimage/wall2.jpg": "0c07c19b9fa0f8613b91b621b48ff8ce",
"assets/assets/images/profile.jpeg": "14df397fb9f288a50ec27d118233dd2e",
"assets/assets/images/profile.png": "e3dc8953298183b98be72a4dd6c8a07a",
"assets/assets/images/profiles.jpeg": "14df397fb9f288a50ec27d118233dd2e",
"assets/assets/images/wall1.jpg": "3294a2c005713c4daa160179d39a70df",
"assets/assets/images/wall2.jpg": "0c07c19b9fa0f8613b91b621b48ff8ce",
"assets/assets/images/wall3.jpg": "e0492996fe6fa110673e12facd38d71b",
"assets/FontManifest.json": "c75f7af11fb9919e042ad2ee704db319",
"assets/fonts/MaterialIcons-Regular.otf": "3657fd0f5d3b229cdeca2fc49a97f88e",
"assets/NOTICES": "ae737ffd20aefa3a6c953c0ed620843c",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/font_awesome_flutter/lib/fonts/Font-Awesome-7-Brands-Regular-400.otf": "c75aee6acb920503d951b8369c61dc3a",
"assets/packages/font_awesome_flutter/lib/fonts/Font-Awesome-7-Free-Regular-400.otf": "8d0acfbf774979914d3c0d736f4be13e",
"assets/packages/font_awesome_flutter/lib/fonts/Font-Awesome-7-Free-Solid-900.otf": "5b8d20acec3e57711717f61417c1be44",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/shaders/stretch_effect.frag": "40d68efbbf360632f614c731219e95f0",
"canvaskit/canvaskit.js": "8331fe38e66b3a898c4f37648aaf7ee2",
"canvaskit/canvaskit.js.symbols": "a3c9f77715b642d0437d9c275caba91e",
"canvaskit/canvaskit.wasm": "9b6a7830bf26959b200594729d73538e",
"canvaskit/chromium/canvaskit.js": "a80c765aaa8af8645c9fb1aae53f9abf",
"canvaskit/chromium/canvaskit.js.symbols": "e2d09f0e434bc118bf67dae526737d07",
"canvaskit/chromium/canvaskit.wasm": "a726e3f75a84fcdf495a15817c63a35d",
"canvaskit/skwasm.js": "8060d46e9a4901ca9991edd3a26be4f0",
"canvaskit/skwasm.js.symbols": "3a4aadf4e8141f284bd524976b1d6bdc",
"canvaskit/skwasm.wasm": "7e5f3afdd3b0747a1fd4517cea239898",
"canvaskit/skwasm_heavy.js": "740d43a6b8240ef9e23eed8c48840da4",
"canvaskit/skwasm_heavy.js.symbols": "0755b4fb399918388d71b59ad390b055",
"canvaskit/skwasm_heavy.wasm": "b0be7910760d205ea4e011458df6ee01",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "24bc71911b75b5f8135c949e27a2984e",
"flutter_bootstrap.js": "c2e46437ecf68a241771b65298c17bb3",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "3bacb434bcba057c860e2cf46332fb99",
"/": "3bacb434bcba057c860e2cf46332fb99",
"main.dart.js": "485394b527cb17bb31f068f9a70bc2da",
"manifest.json": "8a85a924ad1927ae45997683c592f531",
"README.md": "c294eb872075a287e83abd76e5478549",
"version.json": "746a6d12a4fbfd86b7d3d48f7e2ad431"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
