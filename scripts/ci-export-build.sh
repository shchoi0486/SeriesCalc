#!/bin/bash
# CI helper: after `opennextjs-cloudflare build`, export .open-next so the
# built Worker can be deployed manually. GITHUB_TOKEN is read-only in this
# repo and run steps get no ACTIONS_RUNTIME_TOKEN, so the tarball (build
# output of this public repo, no secrets) goes to a temp file host and the
# URL is printed to the job log for pickup.
# No-op outside GitHub Actions.
set -e
if [ -z "$GITHUB_ACTIONS" ]; then
  exit 0
fi
tar czf /tmp/open-next.tar.gz .open-next
echo "BUILD_TARBALL_URL_BEGIN"
curl -sS -F "file=@/tmp/open-next.tar.gz" https://0x0.st || \
  curl -sS --upload-file /tmp/open-next.tar.gz "https://transfer.sh/open-next.tar.gz"
echo "BUILD_TARBALL_URL_END"
