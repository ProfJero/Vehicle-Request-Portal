/* Serves the portal. The page and the Firebase SDK bundle are built into the Worker,
   so a deploy is a single script upload. Data lives in Cloud Firestore. */
import html from '../public/index.html';
import firebaseJs from '../public/firebase.js.txt';

const SEC = {
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'strict-origin-when-cross-origin',
  'x-frame-options': 'DENY'
};

export default {
  async fetch(request) {
    const { pathname } = new URL(request.url);
    if (pathname === '/firebase.js') {
      return new Response(firebaseJs, { headers: { ...SEC, 'content-type': 'text/javascript; charset=utf-8', 'cache-control': 'public, max-age=3600' } });
    }
    if (pathname === '/favicon.ico') return new Response(null, { status: 204 });
    return new Response(html, { headers: { ...SEC, 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-cache' } });
  }
};
