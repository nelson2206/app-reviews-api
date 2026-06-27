// Utilidades compartidas por las funciones serverless.
export function cors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');
}

// Normaliza una reseña de Google Play al esquema común (igual que el de Apple).
export function normalizeGP(rv, { appId, name, country, extracted_at }) {
  return {
    source: 'Google Play',
    app_name: name || appId,
    app_id: appId,
    review_id: rv.id,
    review_title: '',                       // Google Play no tiene títulos de reseña
    review_text: rv.text || '',
    rating: rv.score || null,
    user_name: rv.userName || 'Anónimo',
    review_date: rv.date || null,           // ISO string
    app_version: rv.version || null,
    developer_response: rv.replyText || null,
    country,
    extracted_at,
  };
}
