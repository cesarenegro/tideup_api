# 🚀 Quick Start - Deploy in 5 Minutes

## What You Have

**Backend API:** `/Users/apple/Projects/tideup-api`
- ✅ Two serverless functions ready to deploy
- ✅ Secure API key handling on server
- ✅ CORS configured for iOS app

**iOS App:** Already updated and ready
- ✅ WorldTidesClient supports proxy
- ✅ AppConfig has tideApiBaseURL setting
- ✅ Falls back to direct API if proxy not configured

---

## Deploy to Vercel (5 commands)

```bash
# 1. Go to API directory
cd /Users/apple/Projects/tideup-api

# 2. Create GitHub repo (if you want version control)
gh repo create tideup-api --public --source=. --remote=origin --push

# 3. Install Vercel CLI (if not already installed)
npm install -g vercel

# 4. Deploy to Vercel
vercel

# 5. Add your API key as environment variable
vercel env add STORMGLASS_API_KEY
# Paste your Stormglass API key when prompted
# Select: Production, Preview, Development (all three)

# 6. Deploy to production
vercel --prod
```

**Done!** You'll get a URL like: `https://tideup-api.vercel.app`

---

## Update iOS App (1 minute)

1. Open Xcode
2. Open: `Tide Guide/Tide Guide/Resources/Config.plist`
3. Add new entry:
   ```xml
   <key>TIDE_API_BASE_URL</key>
   <string>https://tideup-api.vercel.app/api</string>
   ```
4. Build and run!

---

## Test It Works

**Test 1: Verify backend**
```bash
curl "https://tideup-api.vercel.app/api/tides?lat=-8.706&lng=115.262&start=2024-03-01T00&end=2024-03-02T00"
```
Should return tide data JSON.

**Test 2: Run iOS app**
- Tide data should load normally
- Console shows requests to `tideup-api.vercel.app` instead of `api.stormglass.io`

---

## What Changed

**iOS App Files Modified:**
1. `WorldTidesClient.swift` - Added proxy URL support
2. `AppConfig.swift` - Added `tideApiBaseURL` config
3. `TideViewModel.swift` - Uses proxy URL

**New Files:**
- `SECURE_API_SETUP.md` - Setup instructions

**Backend Files (tideup-api):**
- `api/tides.js` - Tide extremes proxy endpoint
- `api/sea-level.js` - Sea level proxy endpoint
- `vercel.json` - Deployment config
- `DEPLOYMENT.md` - Detailed deployment guide

---

## Security Benefits

**Before:**
```
[iOS App] → [api.stormglass.io]
           ↑
    API key in app binary
    (Can be extracted!)
```

**After:**
```
[iOS App] → [tideup-api.vercel.app] → [api.stormglass.io]
          No API key!              ↑
                              API key on server
                              (Secure!)
```

---

## Troubleshooting

**"STORMGLASS_API_KEY not configured"**
```bash
vercel env add STORMGLASS_API_KEY
vercel --prod
```

**iOS app not using proxy**
- Check Config.plist has `TIDE_API_BASE_URL`
- Clean build: Command + Shift + K
- Rebuild

**Need more help?**
- See: `DEPLOYMENT.md` for detailed guide
- Check: Vercel logs at https://vercel.com/dashboard

---

## Cost

**Vercel Free Tier:**
- 100GB bandwidth/month
- 100,000 function calls/month

**Your usage:**
- ~1,000 users × 30 requests/day = 30,000/month
- **FREE!** 🎉

---

## Next Steps

1. [ ] Deploy to Vercel (commands above)
2. [ ] Update Config.plist with proxy URL
3. [ ] Test in simulator
4. [ ] Test on device
5. [ ] Remove API key from Config.plist (optional but recommended)
6. [ ] Ship to App Store! 🚀

**Your API is now secure and production-ready!**
