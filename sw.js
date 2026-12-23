/* 연말정산 도우미 서비스 워커: 한 번 열면 인터넷 없이도 열리게 저장 */
const CACHE = 'yth-v3';
// 첫 로딩·설치는 가벼운 껍데기만 미리 저장. lib/html2pdf.bundle.min.js(885KB)는 PDF 버튼을 처음 누를 때 fetch하고, 아래 fetch 핸들러가 성공 응답을 캐시에 넣어요(한 번 받은 뒤엔 오프라인에서도 PDF 동작).
const SHELL = ['./', './index.html', './book.json', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('yth-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url); if (u.origin !== location.origin) return;
  // 화면과 책자 데이터: 새 버전을 먼저 받고, 안 되면 저장본
  e.respondWith(fetch(r).then(res => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then(x => x.put(r, c)); } return res; })
    .catch(() => caches.match(r).then(hit => hit || (r.mode === 'navigate' ? caches.match('./index.html') : undefined))));
});
