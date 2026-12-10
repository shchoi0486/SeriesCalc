#!/bin/bash
# CI helper: after `opennextjs-cloudflare build`, export .open-next to the
# short-lived `build-out` branch using the checkout's GITHUB_TOKEN credentials,
# so the built Worker can be deployed manually (repo has no CF secrets yet).
# No-op outside GitHub Actions.
set -e
if [ -z "$GITHUB_ACTIONS" ]; then
  exit 0
fi
tar czf /tmp/open-next.tar.gz .open-next
git config user.name "github-actions[bot]"
git config user.email "github-actions[bot]@users.noreply.github.com"
git checkout --orphan build-out
git rm -rf . >/dev/null 2>&1 || true
cp /tmp/open-next.tar.gz .
git add open-next.tar.gz
git commit -m "build artifact $GITHUB_RUN_ID"
git push -f origin build-out
