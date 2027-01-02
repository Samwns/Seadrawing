#!/usr/bin/env bash
# Empacota o instalador Windows x64 (setup.exe) usando NSIS (makensis).
set -euo pipefail
cd "$(dirname "$0")/.."
exe_src=${1:-build/seadrawing-windows-x64-portable.exe}
out_file=${2:-build/seadrawing-windows-x64-setup.exe}

if [[ ! -f "$exe_src" ]]; then
    echo "Executável portátil não encontrado: $exe_src" >&2
    exit 1
fi
if ! command -v makensis >/dev/null 2>&1; then
    echo "makensis (NSIS) não encontrado. Instale o pacote 'nsis'." >&2
    exit 1
fi

version=$(tr -d '[:space:]' < VERSION)
mkdir -p "$(dirname "$out_file")"
work=$(mktemp -d)
trap 'rm -rf -- "$work"' EXIT

python3 - "$work/seadrawing.ico" <<'PY'
from pathlib import Path
import struct, sys

entries = []
try:
    from PIL import Image
    import io
    src = Image.open("assets/icon_512.png").convert("RGBA")
    for sz in (16, 32, 48, 64, 128, 256):
        buf = io.BytesIO()
        src.resize((sz, sz), Image.LANCZOS).save(buf, format="PNG")
        entries.append((sz, buf.getvalue()))
except Exception:
    entries.append((64, Path("assets/icon_64.png").read_bytes()))
    entries.append((256, Path("assets/icon_512.png").read_bytes()))

ico = bytearray(struct.pack("<HHH", 0, 1, len(entries)))
offset = 6 + 16 * len(entries)
for sz, data in entries:
    dim = 0 if sz >= 256 else sz
    ico += struct.pack("<BBBBHHII", dim, dim, 0, 0, 1, 32, len(data), offset)
    offset += len(data)
for _, data in entries:
    ico += data
Path(sys.argv[1]).write_bytes(bytes(ico))
PY

makensis -V2 \
    -DAPP_VERSION="$version" \
    -DEXE_SOURCE="$(realpath "$exe_src")" \
    -DICON_SOURCE="$work/seadrawing.ico" \
    -DOUT_FILE="$(realpath -m "$out_file")" \
    tools/windows-installer.nsi
