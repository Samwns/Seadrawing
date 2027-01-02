#!/usr/bin/env bash
# Compila o executável portátil autônomo do Seadrawing para Windows x64:
# - Embute ícone .ico, manifesto DPI-aware (Windows 10/11), VERSIONINFO e recursos PNG (101/102)
# - Converte o subsistema PE para WINDOWS GUI (sem janela preta de console) e recalcula o checksum PE.
set -euo pipefail
cd "$(dirname "$0")/.."
dest=${1:-build/seadrawing-windows-x64-portable.exe}
runtime=${OFS_RUNTIME_WIN:-${OFS_SOURCE:-../Obsidian-Fault-Script/ofs}/dist/magma_win.o}
if [[ ! -f "$runtime" ]]; then
    echo "Defina OFS_RUNTIME_WIN com o caminho de magma_win.o" >&2
    exit 1
fi
version=$(tr -d '[:space:]' < VERSION)
mkdir -p "$(dirname "$dest")"
work=$(mktemp -d)
trap 'rm -rf -- "$work"' EXIT

# Gera seadrawing.ico (PNG-in-ICO compatível com Windows Vista/7/10/11) + seadrawing.manifest + seadrawing.rc
python3 - "$work" "$version" <<'PY'
from pathlib import Path
import struct, sys

work = Path(sys.argv[1])
ver_str = sys.argv[2]
parts = [int(p) for p in ver_str.split("-")[0].split(".") if p.isdigit()]
while len(parts) < 4:
    parts.append(0)
v0, v1, v2, v3 = parts[0], parts[1], parts[2], parts[3]

# ICO com icon_64.png (64x64) e icon_512.png (256x256 PNG-in-ICO ou reduzido com Pillow se disponível)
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
(work / "seadrawing.ico").write_bytes(bytes(ico))

manifest = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<assembly xmlns="urn:schemas-microsoft-com:asm.v1" manifestVersion="1.0">
  <assemblyIdentity version="{v0}.{v1}.{v2}.{v3}" processorArchitecture="amd64" name="Samwns.Seadrawing" type="win32"/>
  <description>Seadrawing Studio</description>
  <trustInfo xmlns="urn:schemas-microsoft-com:asm.v3">
    <security>
      <requestedPrivileges>
        <requestedExecutionLevel level="asInvoker" uiAccess="false"/>
      </requestedPrivileges>
    </security>
  </trustInfo>
  <compatibility xmlns="urn:schemas-microsoft-com:compatibility.v1">
    <application>
      <supportedOS Id="{{8e0f7a12-bfb3-4fe8-b9a5-48fd50a15a9a}}"/>
      <supportedOS Id="{{1f676c76-80e1-4239-95bb-83d0f6d0da78}}"/>
      <supportedOS Id="{{4a2f28e3-53b9-4441-ba9c-d69d4a4a6e38}}"/>
      <supportedOS Id="{{35138b9a-5d96-4fbd-8e2d-a2440225f93a}}"/>
    </application>
  </compatibility>
  <application xmlns="urn:schemas-microsoft-com:asm.v3">
    <windowsSettings>
      <dpiAware xmlns="http://schemas.microsoft.com/SMI/2005/WindowsSettings">true/pm</dpiAware>
      <dpiAwareness xmlns="http://schemas.microsoft.com/SMI/2016/WindowsSettings">PerMonitorV2, PerMonitor</dpiAwareness>
      <longPathAware xmlns="http://schemas.microsoft.com/SMI/2016/WindowsSettings">true</longPathAware>
    </windowsSettings>
  </application>
</assembly>
""".format(v0=v0, v1=v1, v2=v2, v3=v3)
(work / "seadrawing.manifest").write_text(manifest, encoding="utf-8")

rc = f'''1 ICON "{work / "seadrawing.ico"}"
1 24 "{work / "seadrawing.manifest"}"
101 RCDATA "assets/icon_crop.png"
102 RCDATA "assets/icon_512.png"

1 VERSIONINFO
FILEVERSION {v0},{v1},{v2},{v3}
PRODUCTVERSION {v0},{v1},{v2},{v3}
FILEOS 0x40004L
FILETYPE 0x1L
BEGIN
  BLOCK "StringFileInfo"
  BEGIN
    BLOCK "041604B0"
    BEGIN
      VALUE "CompanyName", "Samwns"
      VALUE "FileDescription", "Seadrawing Studio"
      VALUE "FileVersion", "{ver_str}"
      VALUE "InternalName", "Seadrawing"
      VALUE "OriginalFilename", "Seadrawing.exe"
      VALUE "ProductName", "Seadrawing"
      VALUE "ProductVersion", "{ver_str}"
    END
  END
  BLOCK "VarFileInfo"
  BEGIN
    VALUE "Translation", 0x0416, 1200
  END
END
'''
(work / "seadrawing.rc").write_text(rc, encoding="utf-8")
PY

x86_64-w64-mingw32-windres -I . -O coff "$work/seadrawing.rc" "$work/resources.o"
x86_64-w64-mingw32-ld -r "$runtime" "$work/resources.o" -o "$work/runtime.o"
OFS_RUNTIME_WIN="$work/runtime.o" ofs build --target windows seadrawing.oal -o "$dest"

# Ajusta Subsystem PE32+ para WINDOWS GUI (2), recalcula PE CheckSum e valida recursos embutidos
python3 - "$dest" <<'PY'
from pathlib import Path
import struct, sys

p = Path(sys.argv[1])
data = bytearray(p.read_bytes())

if Path("assets/icon_crop.png").read_bytes() not in data:
    sys.exit("A arte da Sea não foi incorporada ao executável")

pe_off = struct.unpack_from("<I", data, 0x3C)[0]
if data[pe_off:pe_off+4] != b"PE\x00\x00":
    sys.exit("Cabeçalho PE inválido")

opt_off = pe_off + 24
magic = struct.unpack_from("<H", data, opt_off)[0]
if magic != 0x20B:
    sys.exit(f"Esperado PE32+ (0x20B), obtido 0x{magic:x}")

# Subsystem offset no PE32+ Optional Header = +68; CheckSum = +64
struct.pack_into("<H", data, opt_off + 68, 2)  # IMAGE_SUBSYSTEM_WINDOWS_GUI
struct.pack_into("<I", data, opt_off + 64, 0)  # zera checksum antes de recalcular

# Algoritmo padrão PE CheckSum (ImageHlp CheckSumMappedFile)
checksum = 0
n = len(data)
for i in range(0, n - (n & 1), 2):
    w = data[i] | (data[i + 1] << 8)
    checksum += w
    checksum = (checksum & 0xFFFF) + (checksum >> 16)
if n & 1:
    checksum += data[-1]
    checksum = (checksum & 0xFFFF) + (checksum >> 16)
checksum = (checksum & 0xFFFF) + (checksum >> 16)
checksum = (checksum + n) & 0xFFFFFFFF
struct.pack_into("<I", data, opt_off + 64, checksum)

p.write_bytes(bytes(data))
PY
