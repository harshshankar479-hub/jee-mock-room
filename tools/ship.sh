#!/bin/bash
# bash tools/ship.sh [now] : puts the papers branch live by bringing it and main together and pushing both.
# Waits at least 25 minutes between deployments to stay under the daily limit; papers saved meanwhile go out with the next one. "now" skips the wait.
cd "$(dirname "$0")/.." || exit 1
git fetch -q origin +refs/heads/main:refs/remotes/origin/main +refs/heads/papers:refs/remotes/origin/papers; age=$(( $(date +%s) - $(git log -1 --format=%ct origin/main) )); if [ "$1" != now ] && [ $age -lt 1500 ]; then echo "main went live $((age / 60)) minutes ago, so these papers go out with the next one"; exit 0; fi
for i in 1 2 3 4 5 6; do git fetch -q origin +refs/heads/main:refs/remotes/origin/main +refs/heads/papers:refs/remotes/origin/papers && git merge -q --no-edit origin/papers && git merge -q --no-edit origin/main && git push -q origin HEAD:papers && git push -q origin HEAD:main && { echo live; exit 0; }; sleep $((RANDOM % 8 + 2)); done; echo "could not ship"; exit 1
