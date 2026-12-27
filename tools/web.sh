#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")/.."
d=${OFS_HOME:-../Obsidian-Fault-Script/ofs/dist}
mkdir -p build/web
if [[ ${1:-} != --link ]]; then
cat >build/web/ui.ofs <<'END'
claim rift, abyss
attach {F:../../seadrawing.oal}
vein main() -> stone { return 0; }
END
OFSCC_MAX_CPU_SECONDS=300 OFSCC_MAX_MEM=34359738368 "$d/ofs" ir build/web/ui.ofs -o build/web/ui.ll
fi
exports="__ofs_init_globals _oal_app_aberta mt__enabled sd__web_host oal__pixels oal__screen oal__mobile_ui oal__set_density oal__start oal__resize oal__frame oal___clock_ms oal__render oal__touch_down_id oal__touch_move_id oal__touch_up_id oal__touch_cancel oal__wheel oal__key_event oal__set_mods oal__on_back sd__on_wheel_zoom sd__automatic_updates sd__proj_name sd__has_doc sd__open_external io__save_any stylus__feed stylus__release oal__refresh sd___finish_edit sd___add_image_layer sd__cur_mx sd__cur_my sd__cur_hover_on sd__on_mid_down sd__on_mid_move sd__on_mid_up sd__on_right_down oal__redraw history__budget sd___save_current sd__cur_path sd___font_import sd__txt_inline_on oal___focus_k"
# Replace native syscalls with browser host imports, discard desktop entry point.
sed -E 's/call i64 asm sideeffect "syscall".*/add i64 0, -1/' "$d/magma.ll" >build/web/runtime.ll
python3 tools/web_ir.py
llvm-link build/web/{browser,runtime}.ll -o build/web/all.bc
opt -passes=internalize,globaldce -internalize-public-api-list="${exports// /,}" build/web/all.bc -o build/web/web.bc
clang --target=wasm32-unknown-unknown -Wno-override-module -mbulk-memory -O2 -c build/web/web.bc -o build/web/web.o
lld=${WASM_LD:-wasm-ld}
if ! command -v "$lld" >/dev/null; then lld=/usr/lib64/rocm/llvm/bin/ld.lld; fi
flavor=()
if [[ "$lld" != *wasm-ld* ]]; then flavor=(-flavor wasm); fi
"$lld" "${flavor[@]}" --no-entry --allow-undefined --export=__heap_base -z stack-size=8388608 $(printf -- '--export=%s ' $exports) build/web/web.o -o docs/web/seadrawing.wasm
chmod 644 docs/web/seadrawing.wasm
mkdir -p utilitarios/itchio
version=$(cat VERSION)
outfile="$PWD/utilitarios/itchio/Seadrawing-Web-$version-itchio.zip"
(cd docs/web && zip -q -9 -FS "$outfile" index.html studio.js host.js seadrawing.wasm icon_crop.png icon_64.png DejaVuSans{,-Bold}.ttf DejaVu-LICENSE.txt)
unzip -tq "$outfile"
