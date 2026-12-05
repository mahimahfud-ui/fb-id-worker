# fb-id-worker

One-click Facebook OAuth user-ID harvester — now Node.js / Express for **Render.com**.

> Previously a Cloudflare Worker. Rewritten for Render web service.

## Deploy on Render

1. Go to [Render Dashboard](https://dashboard.render.com) → **New** → **Web Service**
2. Connect the GitHub repo `mahimahfud-ui/fb-id-worker`
3. Settings:
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Free (or higher)
4. **Environment Variables** (required):

| Key | Required | Description |
|-----|----------|-------------|
| `FB_APP_ID` | Yes | Facebook App ID |
| `STATE_SECRET` | Yes | Random secret for OAuth state (e.g. 32+ chars) |
| `ADMIN_KEY` | Yes | Secret key to access `/admin` |
| `FB_APP_SECRET` | No | Enables server-side code flow + PKCE |
| `TG_TOKEN` | No | Telegram bot token for notifications |
| `TG_CHAT` | No | Telegram chat ID |
| `BASE_URL` | Recommended | Your Render URL, e.g. `https://fb-id-worker.onrender.com` |
| `REDIRECT_AFTER` | No | Where to send user after login (default Facebook) |
| `FB_SCOPE` | No | Default `public_profile` |

5. Deploy. After first deploy, copy the service URL.

6. Facebook Developer Console:
   - Valid OAuth Redirect URI: `https://YOUR-SERVICE.onrender.com/cb`
   - App Mode → **Live**

7. Optional but recommended: set `BASE_URL` to the exact Render URL so redirects stay correct.

## Local run

```bash
cp .env.example .env
# fill FB_APP_ID, STATE_SECRET, ADMIN_KEY
npm install
npm run dev
```

Open http://localhost:3000

## Routes

| Path | Description |
|------|-------------|
| `/` | Starts Facebook OAuth |
| `/cb` | OAuth callback |
| `/admin?key=ADMIN_KEY` | View harvested hits |
| `/api/export.csv?key=ADMIN_KEY` | CSV export |
| `/api/latest?key=ADMIN_KEY` | Latest hit JSON |
| `/healthz` | Health check |

## Storage note

Hits are stored **in-memory**. On Render free tier the filesystem is ephemeral, so data is lost when the service restarts or sleeps. For durable storage later you can swap `src/store.ts` for Postgres / Redis / Upstash.

## Admin

```
https://YOUR-SERVICE.onrender.com/admin?key=YOUR_ADMIN_KEY
```
