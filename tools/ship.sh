#!/bin/bash
# bash tools/ship.sh : puts the papers branch live by bringing it and main together and pushing both
cd "$(dirname "$0")/.." || exit 1
for i in 1 2 3 4 5 6; do git fetch -q origin && git merge -q --no-edit origin/papers && git merge -q --no-edit origin/main && git push -q origin HEAD:papers && git push -q origin HEAD:main && { echo live; exit 0; }; sleep $((RANDOM % 8 + 2)); done; echo "could not ship"; exit 1
