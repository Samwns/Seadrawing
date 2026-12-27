// Adapt the Linux/OAL compiler output to the browser's WebAssembly ABI.
const { readFileSync, writeFileSync } = require('node:fs');
const assert = require('node:assert/strict');

let source = readFileSync('build/web/ui.ll', 'utf8');
// WebAssembly requires exact libc call signatures.
for (const [name, args] of [
    ['fclose', 'ptr'], ['fseek', 'ptr, i64, i64'], ['system', 'ptr'], ['fputs', 'ptr, ptr'],
]) {
    source = source.replaceAll(`call i32 @${name}(`, `call i32 @web_${name}(`);
    source += `\ndeclare i32 @web_${name}(${args})\n`;
}
source = source.replace(/@web_fseek\((ptr %\w+, i64 [^,]+, i32 )/g, '@web_seek32($1');
source += 'declare i32 @web_seek32(ptr, i64, i32)\n';
for (const name of ['mkdir', 'access']) {
    const call = new RegExp(`call i32 @${name}\\((ptr %\\w+, i64 )`, 'g');
    source = source.replace(call, `call i32 @web_${name}($1`);
    source += `declare i32 @web_${name}(ptr, i64)\n`;
}

// The browser handles file pickers asynchronously and calls sd.open_external.
for (const name of [
    'sd__open_file_dialog', 'sd__layer_add_image', 'sd___font_dialog', 'sd__save_as_dialog',
]) {
    const definition = new RegExp(`define void @${name}\\(\\) \\{.*?\\n\\}`, 'gs');
    assert.equal([...source.matchAll(definition)].length, 1, name);
    source = source.replace(definition, `declare void @${name}()`);
}
source = source.replace(/define void @sd___open_url\(ptr [^)]*\) \{.*?\n\}/gs,
    'declare void @sd___open_url(ptr)');
for (const name of ['sd__set_stylus_tilt', 'sd__set_fx_compare']) {
    source = source.replaceAll(`call void @${name}(i64 `, `call void @web_${name}(i64 `);
    source += `
define void @web_${name}(i64 %v) {
  %flag = trunc i64 %v to i32
  call void @${name}(i32 %flag)
  ret void
}
`;
}

const runtime = 'build/web/runtime.ll';
writeFileSync(runtime, readFileSync(runtime, 'utf8')
    .replace(/(@xen_memset\(ptr %\w+, )i64 0/g, '$1i32 0')
    .replaceAll('@write(i64 2,', '@write(i32 2,'));
writeFileSync('build/web/browser.ll', source);
