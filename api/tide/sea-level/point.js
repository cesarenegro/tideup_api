// Vercel serverless function - Tide sea-level endpoint
// Matches Stormglass API path structure: /api/tide/sea-level/point

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { lat, lng, start, end } = req.query;

  if (!lat || !lng || !start || !end) {
    return res.status(400).json({
      error: 'Missing required parameters: lat, lng, start, end'
    });
  }

  const API_KEY = process.env.STORMGLASS_API_KEY;

  if (!API_KEY) {
    console.error('STORMGLASS_API_KEY not configured');
    return res.status(500).json({ error: 'Server configuration error' });
  }

  try {
    const params = new URLSearchParams({ lat, lng, start, end });
    const apiUrl = `https://api.stormglass.io/v2/tide/sea-level/point?${params}`;

    const response = await fetch(apiUrl, {
      headers: { 'Authorization': API_KEY }
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`Stormglass error ${response.status}:`, errorText);
      throw new Error(`Stormglass API error: ${response.status}`);
    }

    const data = await response.json();
    res.status(200).json(data);

  } catch (error) {
    console.error('API proxy error:', error);
    res.status(500).json({
      error: 'Failed to fetch tide data',
      details: error.message
    });
  }
}
