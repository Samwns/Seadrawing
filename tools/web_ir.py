"""Adapt the Linux/OAL compiler output to a single-threaded browser host."""
from pathlib import Path
import re
source = Path('build/web/ui.ll').read_text()
# LLVM on native platforms tolerates these libc ABI aliases. WebAssembly
# requires exact call signatures even when the result is discarded.
for name, args in [('fclose','ptr'), ('fseek','ptr, i64, i64'), ('system','ptr'), ('fputs','ptr, ptr')]:
    source = source.replace('call i32 @'+name+'(', 'call i32 @web_'+name+'(')
    source += f'\ndeclare i32 @web_{name}({args})\n'
source = re.sub(r'@web_fseek\((ptr %\w+, i64 [^,]+, i32 )', r'@web_seek32(\1',source)
source += 'declare i32 @web_seek32(ptr, i64, i32)\n'
for name in ['mkdir','access']:
    source = re.sub(r'call i32 @'+name+r'\((ptr %\w+, i64 )',r'call i32 @web_'+name+r'(\1',source)
    source += f'declare i32 @web_{name}(ptr, i64)\n'
# Browser file picker is asynchronous. Its completion calls sd.open_external.
for name in ['sd__open_file_dialog', 'sd__layer_add_image', 'sd___font_dialog', 'sd__save_as_dialog']:
    source, count = re.subn(r'define void @'+name+r'\(\) \{.*?\n\}', 'declare void @'+name+'()', source, flags=re.S)
    assert count == 1, name
source = re.sub(r'define void @sd___open_url\(ptr [^)]*\) \{.*?\n\}', 'declare void @sd___open_url(ptr)',source, flags=re.S)
for fn in ['sd__set_stylus_tilt', 'sd__set_fx_compare']:
    source = source.replace('call void @'+fn+'(i64 ', 'call void @web_'+fn+'(i64 ')
    source += f"""
define void @web_{fn}(i64 %v) {{
  %flag = trunc i64 %v to i32
  call void @{fn}(i32 %flag)
  ret void
}}
"""
runtime = Path('build/web/runtime.ll')
runtime.write_text(re.sub(r'(@xen_memset\(ptr %\w+, )i64 0', r'\1i32 0', runtime.read_text()).replace('@write(i64 2,','@write(i32 2,'))
Path('build/web/browser.ll').write_text(source)
