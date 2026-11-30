#!/usr/bin/env bash
set -euo pipefail

PROFILE="core"
TARGET="${OPENCODE_CONFIG_DIR:-$HOME/.config/opencode}"
DRY_RUN=0

usage() {
  cat <<USAGE
Usage: ./scripts/install.sh [--profile core|vibe|builder|mega] [--target DIR] [--dry-run]
USAGE
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --profile) PROFILE="$2"; shift 2;;
    --target) TARGET="$2"; shift 2;;
    --dry-run) DRY_RUN=1; shift;;
    -h|--help) usage; exit 0;;
    *) echo "Unknown arg: $1"; usage; exit 1;;
  esac
done

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PROFILE_FILE="$ROOT/profiles/$PROFILE.json"
[[ -f "$PROFILE_FILE" ]] || { echo "Profile not found: $PROFILE"; exit 1; }

echo "== Open Megazord =="
echo "Profile: $PROFILE"
echo "Target:  $TARGET"
echo

mkdir -p "$TARGET"

if [[ $DRY_RUN -eq 1 ]]; then
  echo "[dry-run] Would merge configs/opencode.base.json into $TARGET/opencode.json"
  echo "[dry-run] Would apply manifests based on $PROFILE_FILE"
  echo "[dry-run] No changes made."
  exit 0
fi

# Minimal safe merge: ensure opencode.json exists and keep existing keys.
CONFIG="$TARGET/opencode.json"
if [[ ! -f "$CONFIG" ]]; then
  cp "$ROOT/configs/opencode.base.json" "$CONFIG"
  echo "Created $CONFIG"
else
  echo "Keeping existing $CONFIG (manual merge recommended; see docs/CATALOG.md)"
fi

echo
echo "Next steps (manual/curated):"
echo "- Review manifests/*.json and profiles/$PROFILE.json"
echo "- Install selected plugins: opencode plugin add <pkg>"
echo "- Add MCPs to $CONFIG under mcp.servers"
echo "- Install skills/agents per docs/CATALOG.md"
echo
echo "Done (safe mode). Full auto-merge coming after catalog validation."
