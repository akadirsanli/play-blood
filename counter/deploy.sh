#!/usr/bin/env bash
# Uploads worker.js. Needs CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN. Pass --first the first time.
set -euo pipefail
cd "$(dirname "$0")"
api="https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/workers/scripts/play-blood-counter"
auth="authorization: Bearer $CLOUDFLARE_API_TOKEN"
migrations=""
[ "${1:-}" = --first ] && migrations=',"migrations":{"new_tag":"v1","new_sqlite_classes":["Counter"]}'
curl -sS --fail-with-body -X PUT "$api" -H "$auth" \
  -F "metadata={\"main_module\":\"worker.js\",\"compatibility_date\":\"2026-01-01\",\"bindings\":[{\"type\":\"durable_object_namespace\",\"name\":\"COUNTER\",\"class_name\":\"Counter\"}]$migrations};type=application/json" \
  -F "worker.js=@worker.js;type=application/javascript+module" > /dev/null
curl -sS --fail-with-body -X POST "$api/subdomain" -H "$auth" -H "content-type: application/json" -d '{"enabled":true}' > /dev/null
echo "Deployed"
