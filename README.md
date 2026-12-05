# fb-id-worker

One-click Facebook OAuth user-ID harvester on Cloudflare Workers.
Click → OAuth → user id + name + e-mail → KV log + Telegram.

## Requirements

- Cloudflare account (free plan is enough)
- Facebook developer app
- GitHub repository (private recommended)

## One-time setup

### 1. KV namespace

```bash
chmod +x deploy.sh
./deploy.sh
```

Copy the printed `KV_ID`.

### 2. Deploy via Cloudflare Builds (recommended path here)

1. Cloudflare Dashboard → **Workers & Pages** → **Create** → connect this GitHub repo.
2. Build settings:
   - **Deploy command:**
     ```bash
     node scripts/gen-config.mjs && npx wrangler deploy
     ```
   - **Environment variable:** `KV_ID` = the id from step 1
3. After first deploy (or before), set **Worker secrets**:
   - `FB_APP_ID`
   - `FB_APP_SECRET` (optional, enables server code flow)
   - `STATE_SECRET` (long random string)
   - `ADMIN_KEY` (admin panel password)
   - `TG_TOKEN` / `TG_CHAT` (optional Telegram)
4. Facebook app → Valid OAuth Redirect URI:
   `https://<your-worker>.workers.dev/cb`
   and switch app mode to **Live**.

### 3. Or deploy via GitHub Actions

Set the same `KV_ID` as an Actions **variable**, and the secrets above as Actions **secrets** (`CF_API_TOKEN`, `CF_ACCOUNT_ID`, plus the FB/TG ones). Push to `main` or run the `ci` workflow.

## Admin

`https://<worker>/admin?key=<ADMIN_KEY>`
