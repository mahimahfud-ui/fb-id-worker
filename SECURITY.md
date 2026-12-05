# Security

## Secrets

| Name | Scope | Required |
|---|---|---|
| `FB_APP_ID` | Worker secret | yes |
| `FB_APP_SECRET` | Worker secret | recommended |
| `STATE_SECRET` | Worker secret | yes |
| `ADMIN_KEY` | Worker secret | yes |
| `TG_TOKEN`, `TG_CHAT` | Worker secret | optional |

`CF_API_TOKEN` and `CF_ACCOUNT_ID` live only in GitHub Actions secrets.

## Hardening already applied

- HMAC-SHA256 signed `state`, constant-time compared
- PKCE (S256) whenever `FB_APP_SECRET` is set
- HttpOnly + Secure + SameSite=Lax session cookie, cleared after use
- Per-IP throttle, `noindex`, `nosniff`, `no-store`
- Admin auth via query key or `Authorization: Bearer`
- `wrangler.toml` generated at build time so the KV id is not committed

## Token storage

`access_token` values are written to KV in plaintext. Set `KV_TTL` (seconds)
to auto-expire records, or delete them from the dashboard.

## Rotating

`STATE_SECRET` — safe to rotate any time, only in-flight logins break.
`ADMIN_KEY` — rotate and update the Worker secret; old links stop working.
`FB_APP_SECRET` — rotate in the FB app, then re-run the deploy workflow.
