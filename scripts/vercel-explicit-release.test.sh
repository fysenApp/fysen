#!/usr/bin/env bash
set -euo pipefail

for config in apps/web/vercel.json apps/api/vercel.json; do
  grep -F '"deploymentEnabled": false' "$config" >/dev/null
  if grep -F '"ignoreCommand"' "$config" >/dev/null; then
    echo "$config must not use ignoreCommand when Git deployments are disabled" >&2
    exit 1
  fi
  if grep -F '"main": true' "$config" >/dev/null || grep -F '"preview-*": true' "$config" >/dev/null; then
    echo "$config must not allow automatic Git deployments" >&2
    exit 1
  fi
done

workflow=.github/workflows/vercel-production-release.yml
test -f "$workflow"
if grep -Eq '^[[:space:]]+schedule:' "$workflow" || grep -F 'cron:' "$workflow" >/dev/null; then
  echo "Production releases must be on demand, not tied to unreliable clock windows" >&2
  exit 1
fi
grep -F '  push:' "$workflow" >/dev/null
grep -F 'branches: [main]' "$workflow" >/dev/null
grep -F 'actions: read' "$workflow" >/dev/null
grep -F 'pull-requests: read' "$workflow" >/dev/null
grep -F 'commits/$GITHUB_SHA/pulls' "$workflow" >/dev/null
grep -F 'for attempt in 1 2 3 4 5 6; do' "$workflow" >/dev/null
grep -F 'if [[ "$attempt" -lt 6 ]]; then' "$workflow" >/dev/null
grep -F 'sleep 5' "$workflow" >/dev/null
grep -F 'actions/workflows/ci.yml/runs?event=pull_request&head_sha=$pr_head' "$workflow" >/dev/null
grep -F 'No successful PR CI run matches the merged PR head.' "$workflow" >/dev/null
grep -F 'Unverified main push' "$workflow" >/dev/null
grep -F 'release_mode=qualified-main-merge' "$workflow" >/dev/null
grep -F 'workflow_dispatch:' "$workflow" >/dev/null
grep -F 'default: auto' "$workflow" >/dev/null
grep -F 'Manual Fysen production releases must be dispatched from main.' "$workflow" >/dev/null
grep -F 'ref: ${{ needs.request.outputs.source_sha }}' "$workflow" >/dev/null
grep -F 'Locked release source $source_sha does not match qualified source $LOCKED_SOURCE_SHA' "$workflow" >/dev/null
if grep -F 'ref: main' "$workflow" >/dev/null; then
  echo "Production release must checkout the immutable trigger SHA, not a moving main ref" >&2
  exit 1
fi
grep -F 'secrets.VERCEL_TOKEN' "$workflow" >/dev/null
grep -F 'team_mV3NpMYd5l7yGmuZkbTf46y8' "$workflow" >/dev/null
grep -F 'prj_G0Vm4jhCg3hWRvVBSEIt5klHO6sS' "$workflow" >/dev/null
grep -F 'prj_sSNtWlPc13Lgr2ws6DdhCfPFtr4E' "$workflow" >/dev/null
grep -F 'https://api.vercel.com/v7/deployments' "$workflow" >/dev/null
grep -F 'https://api.vercel.com/v13/deployments/fysen.vercel.app' "$workflow" >/dev/null
grep -F 'https://api.vercel.com/v13/deployments/fysen-api.vercel.app' "$workflow" >/dev/null
grep -F 'web_production_sha="$(printf '\''%s'\'' "$web_alias" | jq -r' "$workflow" >/dev/null
if grep -F 'web_production_sha="$(printf '\''%s'\'' "$web_deployments"' "$workflow" >/dev/null; then
  echo "Web production identity must use the public alias, not the newest READY build" >&2
  exit 1
fi
grep -F 'tee -a "$GITHUB_STEP_SUMMARY"' "$workflow" >/dev/null
grep -F '.meta.fysenSourceSha // .meta.githubCommitSha' "$workflow" >/dev/null
grep -F 'packages/contracts/*' "$workflow" >/dev/null
grep -F 'packages/database/*' "$workflow" >/dev/null
grep -F 'packages/menu-core/*' "$workflow" >/dev/null
grep -F 'No production-relevant changes have accumulated; this request creates no Vercel deployment' "$workflow" >/dev/null
grep -F 'releases_today < 3' "$workflow" >/dev/null
grep -F 'fysenReleaseBatch // .meta.fysenSourceSha' "$workflow" >/dev/null
grep -F 'The daily limit of three production batches has been reached' "$workflow" >/dev/null
grep -F 'web_pending="$web_needed"' "$workflow" >/dev/null
grep -F 'api_pending="$api_needed"' "$workflow" >/dev/null
grep -F 'if [[ "$web_pending" == "false" && "$api_pending" == "false" ]]; then' "$workflow" >/dev/null
grep -F 'pending changes are not automatically retried' "$workflow" >/dev/null
grep -F 'Run workflow** from **main**, target **auto**' "$workflow" >/dev/null
grep -F -- '--meta "fysenSourceSha=$SOURCE_SHA"' "$workflow" >/dev/null
grep -F -- '--meta "fysenReleaseBatch=$GITHUB_RUN_ID"' "$workflow" >/dev/null
grep -F 'deploy --prebuilt --prod' "$workflow" >/dev/null
# The API's transitive middleware requires an ESM-only module through require().
# Do not set this compatibility option on the web or bypass staged proof.
api_job="$(sed -n '/^  api:$/,/^  proof:$/p' "$workflow")"
flag='--env "NODE_OPTIONS=--experimental-require-module"'
printf '%s\n' "$api_job" | grep -F -- "$flag" >/dev/null
test "$(grep -Fc -- "$flag" "$workflow")" -eq 1
printf '%s\n' "$api_job" | grep -F 'deploy --prebuilt --prod --skip-domain' >/dev/null
printf '%s\n' "$api_job" | grep -F 'verify_archive staged' >/dev/null
printf '%s\n' "$api_job" | grep -F 'verify_archive public' >/dev/null
# Native restaurant menus must be verified on staged and public endpoints,
# not just legacy archive search/browse.
printf '%s\n' "$api_job" | grep -F '/v1/dishes/archive/restaurant?city=Oslo&slug=$slug' >/dev/null
printf '%s\n' "$api_job" | grep -F '.restaurant == $identity' >/dev/null
printf '%s\n' "$api_job" | grep -F '.snapshotId | type == "string" and test("^[0-9a-f]{64}$")' >/dev/null
printf '%s\n' "$api_job" | grep -F '.nextOffset == (if .count > (.items | length)' >/dev/null

grep -F 'https://fysen.vercel.app/' "$workflow" >/dev/null
if grep -F 'https://fysen-matsgran-8572s-projects.vercel.app/' "$workflow" >/dev/null; then
  echo "Release verification must use the public Fysen web alias, not the Vercel team alias" >&2
  exit 1
fi

proof_workflow=.github/workflows/production-pilot-proof.yml
test -f "$proof_workflow"
grep -F 'workflow_dispatch:' "$proof_workflow" >/dev/null
grep -F 'Materialize Fysen production catalog' "$proof_workflow" >/dev/null
grep -F 'workflow_call:' "$proof_workflow" >/dev/null
grep -F 'source_sha:' "$proof_workflow" >/dev/null
# The automatic Free release gate must check the real public archive/mobile app.
# The old DB materialization proof remains strict, but is NOT the Free release gate.
free_proof_workflow=.github/workflows/verify-fysen-mobile-readonly.yml
test -f "$free_proof_workflow"
grep -F 'workflow_call:' "$free_proof_workflow" >/dev/null
grep -F 'source_sha:' "$free_proof_workflow" >/dev/null
grep -F 'uses: ./.github/workflows/verify-fysen-mobile-readonly.yml' "$workflow" >/dev/null
if grep -F 'uses: ./.github/workflows/production-pilot-proof.yml' "$workflow" >/dev/null; then
  echo "Free release must not require legacy full-catalog activation" >&2
  exit 1
fi
grep -F 'source_sha: ${{ needs.prepare.outputs.source_sha }}' "$workflow" >/dev/null
grep -F 'secrets: inherit' "$workflow" >/dev/null
grep -F "needs.prepare.outputs.api_needed == 'true'" "$workflow" >/dev/null
grep -F 'github.event.workflow_run.head_sha' "$proof_workflow" >/dev/null
grep -F 'FYSEN_PUBLIC_WEB_URL: https://fysen.vercel.app' "$proof_workflow" >/dev/null
if grep -Eq '^  push:' "$proof_workflow"; then
  echo "Production proof must not run directly on main pushes before the batched Vercel production release" >&2
  exit 1
fi
if grep -F 'FYSEN_PUBLIC_WEB_URL: https://fysen-matsgran-8572s-projects.vercel.app' "$proof_workflow" >/dev/null; then
  echo "Production proof must use the public Fysen web alias, not the Vercel team alias" >&2
  exit 1
fi

for obsolete in \
  apps/web/.vercel-release \
  apps/api/.vercel-release \
  scripts/vercel-ignore.sh \
  scripts/vercel-ignore.test.sh; do
  if [[ -e "$obsolete" ]]; then
    echo "Obsolete Git release-gate artifact still exists: $obsolete" >&2
    exit 1
  fi
done

# The isolated API preview must reproduce the same runtime compatibility flag
# as staged production, without promoting or deploying to production.
api_preview=.github/workflows/verify-free-archive-api-preview.yml
test -f "$api_preview"
grep -F "VERCEL_CLI_VERSION: '66.6.0'" "$api_preview" >/dev/null
grep -F 'deploy --prebuilt' "$api_preview" >/dev/null
test "$(grep -Fc -- "$flag" "$api_preview")" -eq 1
grep -F 'probe_json health /v1/health' "$api_preview" >/dev/null
if grep -E 'deploy[^[:cntrl:]]*--prod|[[:space:]]promote[[:space:]]|vercel@latest' "$api_preview" >/dev/null; then
  echo "API preview must remain isolated and use a pinned CLI" >&2
  exit 1
fi

echo "Verified-PR-merge or on-demand, maximum-three-daily Vercel Free public release contract passed"
