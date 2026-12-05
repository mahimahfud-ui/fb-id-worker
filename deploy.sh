#!/usr/bin/env bash
set -euo pipefail

echo "-> creating KV namespace HITS"
OUT=$(npx --yes wrangler@3 kv namespace create HITS 2>&1) || { echo "$OUT"; exit 1; }
echo "$OUT"

ID=$(printf '%s' "$OUT" | grep -oE '[a-f0-9]{32}' | head -n1 || true)

if [ -z "$ID" ]; then
  echo
  echo "! could not parse the id, copy it manually into the KV_ID variable"
  exit 1
fi

echo
echo "OK  KV_ID=$ID"
echo "    repo -> Settings -> Secrets and variables -> Actions -> Variables -> KV_ID"
