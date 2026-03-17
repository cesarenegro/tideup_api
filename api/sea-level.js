// Vercel serverless function - Tide sea-level proxy
// Proxies requests to Stormglass tide/sea-level/point endpoint

export default async function handler(req, res) {
  // Only allow GET requests
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Get query parameters from client
  const { lat, lng, start, end } = req.query;

  // Validate required parameters
  if (!lat || !lng || !start || !end) {
    return res.status(400).json({
      error: 'Missing required parameters: lat, lng, start, end'
    });
  }

  // Get API key from environment variable (set in Vercel dashboard)
  const API_KEY = process.env.STORMGLASS_API_KEY;

  if (!API_KEY) {
    console.error('STORMGLASS_API_KEY not configured');
    return res.status(500).json({ error: 'Server configuration error' });
  }

  try {
    // Build Stormglass API URL
    const params = new URLSearchParams({
      lat,
      lng,
      start,
      end
    });

    const apiUrl = `https://api.stormglass.io/v2/tide/sea-level/point?${params}`;

    // Make request to Stormglass API
    const response = await fetch(apiUrl, {
      headers: {
        'Authorization': API_KEY
      }
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`Stormglass API error ${response.status}:`, errorText);
      throw new Error(`Stormglass API error: ${response.status}`);
    }

    const data = await response.json();

    // Return tide data to client
    res.status(200).json(data);

  } catch (error) {
    console.error('API proxy error:', error);
    res.status(500).json({
      error: 'Failed to fetch tide data',
      details: error.message
    });
  }
}
