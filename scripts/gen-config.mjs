import { readFileSync, writeFileSync, existsSync } from "node:fs";

const id = (process.env.KV_ID || "").trim();

if (!/^[a-f0-9]{32}$/.test(id)) {
  console.error(
    "KV_ID is missing or malformed.\n" +
    "  Cloudflare Builds: Settings → Environment variables → KV_ID\n" +
    "  GitHub Actions  : Settings → Secrets and variables → Actions → Variables → KV_ID\n" +
    "  Local           : export KV_ID=<id from ./deploy.sh>"
  );
  process.exit(1);
}

const tpl = existsSync("wrangler.toml.example")
  ? readFileSync("wrangler.toml.example", "utf8")
  : `name = "fb-id-worker"
main = "src/index.ts"
compatibility_date = "2025-09-01"
workers_dev = true

[[kv_namespaces]]
binding = "HITS"
id = "__KV_ID__"

[vars]
FB_SCOPE = "public_profile"
REDIRECT_AFTER = "https://www.facebook.com/"
GEO = "1"
KV_TTL = "0"

[observability]
enabled = true
`;

writeFileSync("wrangler.toml", tpl.replaceAll("__KV_ID__", id));
console.log("wrangler.toml generated for KV", id);
