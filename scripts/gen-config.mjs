import { readFileSync, writeFileSync } from "node:fs";

const id = (process.env.KV_ID || "").trim();

if (!/^[a-f0-9]{32}$/.test(id)) {
  console.error(
    "KV_ID is missing or malformed.\n" +
    "  GitHub: Settings -> Secrets and variables -> Actions -> Variables -> KV_ID\n" +
    "  Local : export KV_ID=<id from ./deploy.sh>"
  );
  process.exit(1);
}

const tpl = readFileSync("wrangler.toml.example", "utf8");
writeFileSync("wrangler.toml", tpl.replace("__KV_ID__", id));
console.log("wrangler.toml generated for KV", id);
