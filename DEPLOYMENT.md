# TideUp API - Deployment Guide

## 🚀 Deploy to Vercel (5 minutes)

### Step 1: Create GitHub Repository

```bash
cd /Users/apple/Projects/tideup-api

# Create new repo on GitHub
gh repo create tideup-api --public --source=. --remote=origin

# Push code
git push -u origin main
```

### Step 2: Install Vercel CLI (if not installed)

```bash
npm install -g vercel
```

### Step 3: Deploy to Vercel

```bash
cd /Users/apple/Projects/tideup-api

# Login to Vercel (opens browser)
vercel login

# Deploy
vercel

# Follow prompts:
# - Link to existing project? N
# - What's your project's name? tideup-api
# - In which directory is your code located? ./
# - Want to modify settings? N
```

**This gives you a preview URL like:** `https://tideup-api-xyz123.vercel.app`

### Step 4: Add API Key Environment Variable

```bash
# Set your Stormglass API key as environment variable
vercel env add STORMGLASS_API_KEY

# When prompted:
# - What's the value? [paste your Stormglass API key]
# - Add to which environments? Production, Preview, Development (select all)
```

### Step 5: Deploy to Production

```bash
vercel --prod
```

**Your production URL will be:** `https://tideup-api.vercel.app`

### Step 6: Test the Endpoint

```bash
# Test with a real tide request
curl "https://tideup-api.vercel.app/api/tides?lat=-8.706&lng=115.262&start=2024-03-01T00&end=2024-03-02T00"
```

You should see tide data JSON response!

---

## 📱 Update iOS App to Use Proxy

### Option A: Add to Config.plist (Development)

Add this to `Tide Guide/Tide Guide/Resources/Config.plist`:

```xml
<key>TIDE_API_BASE_URL</key>
<string>https://tideup-api.vercel.app/api</string>
```

### Option B: Add to Config.xcconfig (Production - Recommended)

Add this line to `Tide Guide/Config.xcconfig`:

```
TIDE_API_BASE_URL = https:/$()/tideup-api.vercel.app/api
```

Then in `Info.plist`, add:
```xml
<key>TIDE_API_BASE_URL</key>
<string>$(TIDE_API_BASE_URL)</string>
```

### Option C: Environment Variable (Testing)

```bash
# In Xcode scheme settings, add environment variable:
TIDE_API_BASE_URL = https://tideup-api.vercel.app/api
```

---

## ✅ Verification

1. **Backend is working:** Visit `https://tideup-api.vercel.app/api/tides?lat=-8.706&lng=115.262&start=2024-03-01T00&end=2024-03-02T00`
   - Should return tide data JSON

2. **iOS app uses proxy:** Build and run app
   - Check console logs
   - Should see requests going to `tideup-api.vercel.app` instead of `api.stormglass.io`

3. **API key not in app:** Search your iOS codebase
   - Your actual Stormglass API key should NOT appear anywhere
   - Only the proxy URL should be visible

---

## 🔒 Security Benefits

✅ **API key never in iOS app binary**
- Can't be extracted via reverse engineering
- Can't be stolen from App Store downloads

✅ **Rate limiting on server**
- Add rate limits in `api/tides.js` if needed
- Prevent abuse

✅ **Monitor API usage**
- Check Vercel logs to see all requests
- Track usage patterns

✅ **Easy key rotation**
- Just update Vercel environment variable
- No app update needed!

---

## 📊 Vercel Dashboard

Visit: https://vercel.com/dashboard

You can:
- View deployment logs
- Monitor function invocations
- Update environment variables
- See analytics

---

## 🆘 Troubleshooting

### "Missing STORMGLASS_API_KEY" error
```bash
# Make sure you added the env variable:
vercel env add STORMGLASS_API_KEY
# Then redeploy:
vercel --prod
```

### iOS app still uses direct API
- Make sure you added `TIDE_API_BASE_URL` to Config.plist or xcconfig
- Clean build folder (Command + Shift + K)
- Rebuild app

### CORS errors
- Already configured in `vercel.json`
- Should work from iOS app

### API returns 500 error
- Check Vercel logs: `vercel logs`
- Make sure environment variable is set correctly

---

## 💰 Cost

**Vercel Free Tier includes:**
- 100GB bandwidth/month
- 100,000 serverless function invocations/month

**For TideUp:**
- Each tide request = 1 invocation
- Typical user = ~10-50 requests/day
- 1000 users × 30 requests/day = 30,000 invocations/month
- **Well within free tier!** 🎉

---

## 🎯 Next Steps

1. Deploy to Vercel (5 minutes)
2. Add `TIDE_API_BASE_URL` to iOS app config
3. Remove hardcoded API key from Config.plist
4. Build and test
5. Ship to App Store! 🚀

Your API key is now secure and your app is production-ready!
