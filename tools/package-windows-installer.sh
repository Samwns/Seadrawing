#!/usr/bin/env bash
# Empacota o instalador Windows x64 (setup.exe) usando NSIS (makensis)
# com ícone oficial e banners da arte da Sea/Naki (164x314 e 150x57).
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

python3 - "$work" <<'PY'
from pathlib import Path
import struct, sys

work = Path(sys.argv[1])

# 1) Ícone multi-resolução (.ico)
entries = []
try:
    from PIL import Image, ImageDraw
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
(work / "seadrawing.ico").write_bytes(bytes(ico))

# 2) Banners NSIS com a arte da Sea/Naki (welcome 164x314 e header 150x57, BMP 24-bit, sem repetir ícone)
try:
    from PIL import Image, ImageDraw, ImageFilter
    art = Image.open("assets/icon_crop.png").convert("RGBA")
    aw, ah = art.size

    # Welcome / Finish banner (164x314) — apenas uma arte limpa em destaque
    w, h = 164, 314
    bg = Image.new("RGBA", (w, h), (18, 15, 32, 255))
    dr = ImageDraw.Draw(bg)
    for y in range(h):
        t = y / (h - 1)
        dr.line([(0, y), (w, y)], fill=(int(18 + 24 * t), int(14 + 16 * t), int(34 + 42 * t), 255))

    glow = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    ImageDraw.Draw(glow).ellipse((-24, 48, 188, 270), fill=(167, 139, 250, 100))
    bg = Image.alpha_composite(bg, glow.filter(ImageFilter.GaussianBlur(26)))

    crop = art.crop((int(aw * 0.02), 0, int(aw * 0.90), ah))
    target_h = 204
    target_w = int(crop.width * target_h / crop.height)
    art_r = crop.resize((target_w, target_h), Image.LANCZOS)
    px = (w - target_w) // 2 + 20
    py = h - 6 - target_h
    bg.alpha_composite(art_r, (px, py))

    bar = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    bdr = ImageDraw.Draw(bar)
    bdr.rectangle((0, h - 6, w, h), fill=(167, 139, 250, 220))
    bg = Image.alpha_composite(bg, bar)
    bg.convert("RGB").save(work / "welcome.bmp", format="BMP")

    # Header banner (150x57) — apenas uma arte limpa à direita
    hw, hh = 150, 57
    hbg = Image.new("RGBA", (hw, hh), (22, 18, 40, 255))
    hdr = ImageDraw.Draw(hbg)
    for x in range(hw):
        t = x / (hw - 1)
        hdr.line([(x, 0), (x, hh)], fill=(int(22 + 26 * t), int(17 + 16 * t), int(42 + 44 * t), 255))
    face = art.crop((int(aw * 0.12), int(ah * 0.08), int(aw * 0.78), int(ah * 0.96)))
    fh = hh - 2
    fw = int(face.width * fh / face.height)
    face_r = face.resize((fw, fh), Image.LANCZOS)
    hbg.alpha_composite(face_r, ((hw - fw) // 2 + 18, 2))
    ImageDraw.Draw(hbg).line([(0, hh - 1), (hw, hh - 1)], fill=(167, 139, 250, 220))
    hbg.convert("RGB").save(work / "header.bmp", format="BMP")
except Exception as exc:
    # Fallback BMP sólido 24-bit caso Pillow não esteja instalado
    def solid_bmp(path: Path, bw: int, bh: int, rgb: tuple[int, int, int]) -> None:
        row_raw = bytes([rgb[2], rgb[1], rgb[0]]) * bw
        pad = (4 - (len(row_raw) % 4)) % 4
        pixels = (row_raw + b"\x00" * pad) * bh
        hdr = struct.pack("<2sIHHI", b"BM", 54 + len(pixels), 0, 0, 54)
        dib = struct.pack("<IIIHHIIIIII", 40, bw, bh, 1, 24, 0, len(pixels), 2835, 2835, 0, 0)
        path.write_bytes(hdr + dib + pixels)
    solid_bmp(work / "welcome.bmp", 164, 314, (28, 22, 52))
    solid_bmp(work / "header.bmp", 150, 57, (28, 22, 52))
PY

makensis -V2 \
    -DAPP_VERSION="$version" \
    -DEXE_SOURCE="$(realpath "$exe_src")" \
    -DICON_SOURCE="$work/seadrawing.ico" \
    -DWELCOME_BMP="$work/welcome.bmp" \
    -DHEADER_BMP="$work/header.bmp" \
    -DOUT_FILE="$(realpath -m "$out_file")" \
    tools/windows-installer.nsi
