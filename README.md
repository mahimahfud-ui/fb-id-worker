# fb-id-worker

One-click Facebook OAuth user-ID harvester on Cloudflare Workers.
Click -> OAuth -> user id + name + e-mail -> KV log + Telegram.

## Requirements

- Cloudflare account (free plan is enough)
- Facebook developer app
- GitHub repository (private recommended)

## One-time setup

### 1. KV namespace

```bash
chmod +x deploy.sh
./deploy.sh
