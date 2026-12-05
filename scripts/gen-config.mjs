import { readFileSync, writeFileSync, existsSync } from "node:fs";

const id = (process.env.KV_ID || "").trim();

if (!/^[a-f0-9]{32}$/.test(id)) {
  console.warn(
    "[gen-config] KV_ID missing — keeping existing wrangler.toml.\n" +
    "  Optional: set KV_ID so [[kv_namespaces]] HITS is written automatically.\n" +
    "  Or bind HITS in Cloudflare Dashboard → Worker → Settings → Bindings.\n" +
    "  Get an id: ./deploy.sh  (or: npx wrangler kv namespace create HITS)"
  );
  process.exit(0);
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
console.log("[gen-config] wrangler.toml generated for KV", id);
