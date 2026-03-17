# TideUp API Proxy

Secure serverless API proxy for TideUp iOS app.

## Purpose

This proxy keeps the Stormglass API key secure on the server instead of embedding it in the iOS app binary.

## Deployment

Deploy to Vercel:

```bash
npm install -g vercel
vercel
```

## Environment Variables

Set in Vercel dashboard:
- `STORMGLASS_API_KEY` - Your Stormglass API key

## API Endpoint

```
GET /api/tides?lat=LAT&lng=LNG&start=TIMESTAMP&end=TIMESTAMP&datum=MSL
```

### Parameters
- `lat` - Latitude (required)
- `lng` - Longitude (required)
- `start` - Unix timestamp (required)
- `end` - Unix timestamp (required)
- `datum` - Tide datum, default MSL (optional)

### Example
```
https://your-deployment.vercel.app/api/tides?lat=-8.6705&lng=115.2126&start=1710720000&end=1711324800&datum=MSL
```

## Local Testing

```bash
vercel dev
```

Then test locally at `http://localhost:3000/api/tides?...`
