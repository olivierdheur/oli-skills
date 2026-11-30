#!/bin/bash
# Install skills into the current project with the oli-skills package.
# Site: https://skillsmixer.com
# Repository: https://github.com/olivierdheur/oli-skills

set -euo pipefail

if ! command -v npx >/dev/null 2>&1; then
  echo "Node.js is required. Install it from https://nodejs.org/"
  exit 1
fi

npx --yes oli-skills init
