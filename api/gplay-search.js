import gplay from 'google-play-scraper';
import { cors } from './_lib.js';

// GET /api/gplay-search?term=banbif&country=pe&lang=es
export default async function handler(req, res) {
  cors(res);
  if (req.method === 'OPTIONS') return res.status(200).end();

  const { term, country = 'pe', lang = 'es' } = req.query;
  if (!term) return res.status(400).json({ error: 'Falta el parámetro "term".' });

  try {
    const results = await gplay.search({ term, country, lang, num: 24 });
    const apps = results.map(a => ({
      appId: a.appId,
      title: a.title,
      developer: a.developer,
      icon: a.icon,
      score: a.score ?? null,
      genre: a.genre ?? '',
    }));
    res.status(200).json({ count: apps.length, apps });
  } catch (e) {
    res.status(500).json({ error: String(e && e.message || e) });
  }
}
