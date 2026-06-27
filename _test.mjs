import search from './api/gplay-search.js';
import reviews from './api/gplay-reviews.js';

function mockRes() {
  return {
    _status: 200, _json: null, _headers: {},
    setHeader(k, v) { this._headers[k] = v; },
    status(c) { this._status = c; return this; },
    json(o) { this._json = o; return this; },
    end() { return this; },
  };
}

// 1) search
let res = mockRes();
await search({ method: 'GET', query: { term: 'banbif', country: 'pe', lang: 'es' } }, res);
console.log('SEARCH status:', res._status, 'count:', res._json.count);
console.log('  first:', JSON.stringify(res._json.apps[0]));
console.log('  CORS header:', res._headers['Access-Control-Allow-Origin']);

// 2) reviews (cap small to be quick)
res = mockRes();
await reviews({ method: 'GET', query: { appId: 'pe.com.banbif.pnappmobile', country: 'pe', lang: 'es', max: '120', name: 'Nueva BanBif App' } }, res);
console.log('REVIEWS status:', res._status, 'count:', res._json.count);
const r0 = res._json.reviews[0];
console.log('  sample fields:', Object.keys(r0).join(','));
console.log('  sample:', JSON.stringify({ rating: r0.rating, user: r0.user_name, date: r0.review_date, text: (r0.review_text || '').slice(0, 60), reply: r0.developer_response ? 'yes' : null, ver: r0.app_version }));

// 3) error path
res = mockRes();
await reviews({ method: 'GET', query: {} }, res);
console.log('NO-APPID status:', res._status, 'error:', res._json.error);
