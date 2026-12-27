#!/usr/bin/env bash
# Mantém a arte da abertura no EXE mesmo quando distribuído sem o ZIP.
set -euo pipefail
cd "$(dirname "$0")/.."
dest=${1:-build/seadrawing-windows-x64.exe}
runtime=${OFS_RUNTIME_WIN:-${OFS_SOURCE:-../Obsidian-Fault-Script/ofs}/dist/magma_win.o}
if [[ ! -f "$runtime" ]]; then
    echo "Defina OFS_RUNTIME_WIN com o caminho de magma_win.o" >&2
    exit 1
fi
mkdir -p "$(dirname "$dest")"
work=$(mktemp -d)
trap 'rm -rf -- "$work"' EXIT
echo '101 RCDATA "assets/icon_crop.png"' > "$work/splash.rc"
x86_64-w64-mingw32-windres -I . -O coff "$work/splash.rc" "$work/splash.o"
x86_64-w64-mingw32-ld -r "$runtime" "$work/splash.o" -o "$work/runtime.o"
OFS_RUNTIME_WIN="$work/runtime.o" ofs build --target windows seadrawing.oal -o "$dest"
python3 - "$dest" <<'PY'
from pathlib import Path
import sys
if Path("assets/icon_crop.png").read_bytes() not in Path(sys.argv[1]).read_bytes():
    sys.exit("A arte da Sea não foi incorporada ao executável")
PY
