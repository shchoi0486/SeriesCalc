#!/bin/bash
# CI helper: after `opennextjs-cloudflare build`, export .open-next as a
# workflow artifact so the built Worker can be deployed manually
# (repo has no CF secrets and GITHUB_TOKEN is read-only here).
# No-op outside GitHub Actions.
set -e
if [ -z "$GITHUB_ACTIONS" ]; then
  exit 0
fi
tar czf /tmp/open-next.tar.gz .open-next
npm install --no-save --no-audit --no-fund @actions/artifact
node scripts/ci-upload-artifact.mjs
