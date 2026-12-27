#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
dest=${1:-build/seadrawing-oal}
mkdir -p "$(dirname "$dest")"
ofs build main.ofs -o "$dest"
python3 - "$dest" <<'PY'
from pathlib import Path
import sys
png = Path("assets/icon_crop.png").read_bytes()
if len(png) > 4194304 or not png.startswith(b"\x89PNG\r\n\x1a\n"):
    sys.exit("PNG inválido ou maior que 4 MiB")
with open(sys.argv[1], "ab") as exe:
    exe.write(png)
    exe.write(len(png).to_bytes(4, "little") + b"SEA1")
PY
