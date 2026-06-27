import gplay from 'google-play-scraper';
import { cors, normalizeGP } from './_lib.js';

// GET /api/gplay-reviews?appId=com.x&country=pe&lang=es&max=300&name=...
export default async function handler(req, res) {
  cors(res);
  if (req.method === 'OPTIONS') return res.status(200).end();

  const { appId, country = 'pe', lang = 'es', name = '' } = req.query;
  if (!appId) return res.status(400).json({ error: 'Falta el parámetro "appId".' });

  const cap = Math.min(parseInt(req.query.max, 10) || 300, 1000);
  const extracted_at = new Date().toISOString();

  try {
    const out = [];
    const seen = new Set();
    let token;
    while (out.length < cap) {
      const r = await gplay.reviews({
        appId, country, lang,
        sort: gplay.sort.NEWEST,
        num: Math.min(150, cap - out.length),
        paginate: true,
        nextPaginationToken: token,
      });
      const batch = r.data || [];
      for (const rv of batch) {
        if (seen.has(rv.id)) continue;
        seen.add(rv.id);
        out.push(normalizeGP(rv, { appId, name, country, extracted_at }));
      }
      token = r.nextPaginationToken;
      if (!token || batch.length === 0) break;
    }
    res.status(200).json({ app_id: appId, count: out.length, reviews: out });
  } catch (e) {
    res.status(500).json({ error: String(e && e.message || e) });
  }
}
