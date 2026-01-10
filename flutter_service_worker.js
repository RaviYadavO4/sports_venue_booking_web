'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "9ba75875b5312e17723dd792594faebe",
"assets/AssetManifest.bin.json": "ceb89513385112861c104a0c558114d2",
"assets/assets/icons/about_fill.png": "bc5d8c0970b50f48066b237221b3f073",
"assets/assets/icons/about_outlined.png": "82197e9f25fbfde685817955c032b667",
"assets/assets/icons/basketball.png": "d049032c1755b119208c038fc2978d7d",
"assets/assets/icons/canteen.png": "aeb3f9f76f6e2fedcd4365610be19cd6",
"assets/assets/icons/changing_room.png": "d1631b1fd447f9cad12f0d639fda07ca",
"assets/assets/icons/charging.png": "67af2d09591984f31738ca1db74d9c60",
"assets/assets/icons/github.png": "d276d54d1d11f2fb2ea5edee28fc7950",
"assets/assets/icons/home_fill.png": "d4a8d881e4c8d71e21030adcd8d78377",
"assets/assets/icons/home_outlined.png": "79c730a4c752f3fdfbd78f137ac9f42d",
"assets/assets/icons/lockers.png": "d16afdc0754c7a88b78ed2db87466b3e",
"assets/assets/icons/pin.png": "f5bc15af170dd1fc025a20f808197d12",
"assets/assets/icons/receipt_fill.png": "29cc9549eff259d05a136ed52ec02229",
"assets/assets/icons/receipt_outlined.png": "3deac44971a0b4e009215b8619eb5150",
"assets/assets/icons/settings_fill.png": "c79f8dee3d202f8911e7e8fafe5f8263",
"assets/assets/icons/settings_outlined.png": "c9f3fd1b5f2c29a13dc20f9a79e9ec43",
"assets/assets/icons/setup.png": "fe4ab6503c8baad6235231303505d84c",
"assets/assets/icons/soccer.png": "ec480f5670bf33a362742778bb29fc8a",
"assets/assets/icons/table_tennis.png": "4302b73fc7b3f05feedd80b455a3b327",
"assets/assets/icons/tennis.png": "d65209c994a0305bd3c3613e1185c20c",
"assets/assets/icons/toilet.png": "68c35347507bf46a8246f5ceaccfed75",
"assets/assets/icons/volley.png": "a6e2bbb50ff7f9b8cfa12e561cf40e58",
"assets/assets/icons/wifi.png": "11d28b9b28498423d67ac5a7b62756b1",
"assets/assets/images/dc_tennis_court.jpg": "11a744a1efcaf796887984137568c483",
"assets/assets/images/jaya_futsal.jpg": "bd48e21c2b29419bd19b1a3a952474d9",
"assets/assets/images/kali_basketball.jpg": "da9dcd90be4c3acedcc7e26de0316df1",
"assets/assets/images/lm_basketball.jpg": "1a1021c48279f2f5986b109c11edf1d2",
"assets/assets/images/no_match_data_illustration.png": "a5ce6ece1fcbe01b3edc9e6cd3577998",
"assets/assets/images/no_transaction_illustration.png": "cf369999c4faba76936edda5f4e92ae7",
"assets/assets/images/onboarding_illustration.png": "c18ac7630dc0ae87d63ff0201929320d",
"assets/assets/images/pringsewu_futsal.jpg": "10983d30857e1541c6292f00a74a526b",
"assets/assets/images/tenis_meja_cortez.jpg": "911e0abbbe6a6accbd1d10b62e979275",
"assets/assets/images/tennis_coates.jpg": "17d06f63272bf3b1d55c49dbfdbd206d",
"assets/assets/images/user.png": "69bb0ec11e240e166a968e0635462a2c",
"assets/assets/images/user_pic.jpg": "418010830ae6fd2a859abd8dca0eb06a",
"assets/assets/images/user_pic.png": "aedb445ecdfac930062dd6434a816432",
"assets/assets/images/user_profile_example.png": "ce8f626848ed91c7d8ca9a708dbb713c",
"assets/assets/images/vio_basketball.jpg": "788a43ee3bd2278705eb81a6101fe152",
"assets/assets/images/voli_pantai.jpg": "d49457d3029461db3bd6f4f0692a3157",
"assets/assets/images/wblue.jpg": "d4327c7d7d5ab7427c52fc350f8ef721",
"assets/assets/images/wing_tennis.jpg": "1152fec99ab388c3eb984bf5f5852f4c",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "07d086eeca7ba6ca79eb05007cc7cb2e",
"assets/NOTICES": "a4a615a4db1fac9e448631423cfc931b",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "703e2c986f46d114bcc5c3bfe2517df8",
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
"flutter_bootstrap.js": "3370ed606ba15296349df4c6e2a02281",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "95b4dd900017aabcde361ebccff281c7",
"/": "95b4dd900017aabcde361ebccff281c7",
"main.dart.js": "1908d7a0adad70772973f92e67ae5ec4",
"manifest.json": "1430740dc9e22dd9732482a672d18381",
"version.json": "463e116e32c4f2b8064e5118efa5468e"};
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
