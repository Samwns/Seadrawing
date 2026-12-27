# Seadrawing Web

The browser entry point attaches the same seadrawing.oal as the desktop build.
OFS emits LLVM IR. The linker keeps the editor and software renderer, with
the browser providing file storage, timing, pointer events and screen output.
No native windows, shell commands, update checks or OS threads are required.

Run `bash tools/web.sh` with OFS_HOME pointing at a compatible OFS distribution
containing ofs, its stdlib and magma.ll. The default uses the adjacent
Obsidian-Fault-Script/ofs/dist checkout. Use matching LLVM tools (tested with
LLVM 22), a WebAssembly linker (WASM_LD), Node.js, zip and unzip.
The script refreshes docs/web/seadrawing.wasm and creates the versioned itch.io
archive under utilitarios/itchio. The --link flag reuses build/web/ui.ll only
when OFS and OAL sources have not changed.

Run `python3 -m http.server 8080 --directory docs` and open /web/ over HTTP.
With Playwright for Node.js installed, run `node tests/web_smoke.cjs` to test the
ZIP inside a sandboxed frame. Set CHROME to the path of a Chromium browser.

Gallery storage uses IndexedDB and belongs to the current site and browser
profile. Keep an exported .sdraw backup to move between devices, itch.io and
GitHub Pages. Native shell integrations and system font discovery are unavailable.
Import font files through Open. The browser host limits individual imports to
128 MiB and runs the renderer on a single thread.
