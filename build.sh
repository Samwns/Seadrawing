#!/bin/sh
# Builds Seadrawing (OFS 3.0+). OFS_HOME points to the compiler's ofs/dist;
# if unset, uses `ofs` from PATH.
set -e
cd "$(dirname "$0")"
OFS="${OFS_HOME:+$OFS_HOME/ofs}"
OFS="${OFS:-ofs}"
if ! "$OFS" version 2>/dev/null | grep -qE 'ofs [23]\.'; then
  echo "Seadrawing requires OFS 2.x/3.x; found '$OFS': $("$OFS" version 2>/dev/null | grep -oE 'ofs [0-9.]+|v[0-9.]+' | head -1)" >&2
  echo "use: OFS_HOME=/path/to/Obsidian-Fault-Script/ofs/dist ./build.sh   (or run: ofs update)" >&2
  exit 1
fi
case "$1" in
  lint)
    mkdir -p build
    "$OFS" build tools/lint.ofs -o build/lint >/dev/null
    OFS_STDLIB_PATH="${OFS_STDLIB_PATH:-${OFS_HOME:+$OFS_HOME/stdlib}}" OFS_LINT=src/main.ofs ./build/lint ;;
  test)
    mkdir -p build
    "$OFS" build tools/lint.ofs -o build/lint >/dev/null
    echo "== lint"
    OFS_STDLIB_PATH="${OFS_STDLIB_PATH:-${OFS_HOME:+$OFS_HOME/stdlib}}" OFS_LINT=src/main.ofs ./build/lint || exit 1
    if command -v magick >/dev/null; then sh tests/gen_formats.sh; else echo "(no magick: format_test skipped or missing build/fmt)"; fi
    for t in tests/*.ofs; do
      n=$(basename "$t" .ofs)
      "$OFS" build "$t" -o "build/$n" >/dev/null
      echo "== $n"; (cd build && "./$n")
    done
    "$OFS" build src/main.ofs -o seadrawing >/dev/null
    echo "== ui (simulated events)"
    SEADRAWING_UITEST=1 XDG_CONFIG_HOME="$PWD/build/cfg" ./seadrawing | grep -v '^\[seadrawing\]' ;;
  *)
    mkdir -p build
    "$OFS" build tools/lint.ofs -o build/lint >/dev/null
    OFS_STDLIB_PATH="${OFS_STDLIB_PATH:-${OFS_HOME:+$OFS_HOME/stdlib}}" OFS_LINT=src/main.ofs ./build/lint >/dev/null || {
      OFS_STDLIB_PATH="${OFS_STDLIB_PATH:-${OFS_HOME:+$OFS_HOME/stdlib}}" OFS_LINT=src/main.ofs ./build/lint; exit 1; }
    "$OFS" build src/main.ofs -o seadrawing
    echo "ok: ./seadrawing" ;;
esac
