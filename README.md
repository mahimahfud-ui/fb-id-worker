# fb-id-worker

One-click Facebook OAuth user-ID harvester on Cloudflare Workers.

## Cloudflare Builds deploy

1. Connect this repo in **Workers & Pages**.
2. **Deploy command** (either works):
   ```bash
   node scripts/gen-config.mjs && npx wrangler deploy
   ```
   or simply:
   ```bash
   npx wrangler deploy
   ```
3. **Optional env:** `KV_ID` = namespace id from `./deploy.sh`  
   If omitted, deploy still succeeds — then bind KV manually:
   - Dashboard → Worker → **Settings → Bindings → Add → KV Namespace**
   - Variable name: `HITS`
4. **Secrets:** `FB_APP_ID`, `STATE_SECRET`, `ADMIN_KEY`  
   Optional: `FB_APP_SECRET`, `TG_TOKEN`, `TG_CHAT`
5. Facebook app redirect URI: `https://<worker>.workers.dev/cb` (Live mode)

## Local KV id (optional auto-bind)

```bash
npx wrangler login
./deploy.sh
# set KV_ID in Cloudflare env or: export KV_ID=... && npm run deploy
```
