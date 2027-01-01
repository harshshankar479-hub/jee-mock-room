#!/bin/bash
# bash tools/save.sh "message" : commits new papers and pushes them to the papers branch, trying again if someone else pushed first
cd "$(dirname "$0")/.." || exit 1; mkdir -p tools/skipped
git add shifts tools/skipped && git diff --cached --quiet || git commit -qm "${1:-Add papers}"
for i in 1 2 3 4 5 6; do git pull -q --rebase origin papers && git push -q origin HEAD:papers && { echo saved; exit 0; }; sleep $((RANDOM % 8 + 2)); done; echo "could not push"; exit 1
