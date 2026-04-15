#!/usr/bin/env bash
# SU10 Platform — Development launcher
# Usage: bash scripts/su10-dev.sh [folder-to-open]

set -e
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(dirname "$SCRIPT_DIR")"
ELECTRON="$ROOT/.build/electron/SU10 Platform.exe"

if [ ! -f "$ELECTRON" ]; then
    echo "ERROR: Electron binary not found at: $ELECTRON"
    echo "Run 'gulp electron' first to download the Electron binary."
    exit 1
fi

FOLDER="${1:-.}"

export VSCODE_DEV=1
export NODE_ENV=development
export VSCODE_SKIP_PRELAUNCH=1

echo "[SU10] Starting SU10 Platform Dev..."
echo "[SU10] Folder: $FOLDER"
exec "$ELECTRON" "$ROOT/out/main.js" "$FOLDER"
