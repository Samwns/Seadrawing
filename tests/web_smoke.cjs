// Run from the repository root with Playwright and Chrome installed.
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } = require('node:fs');
const { createServer } = require('node:http');
const { tmpdir } = require('node:os');
const { extname, join } = require('node:path');
const { chromium } = require('playwright');

async function check(browser, width, height, url, root) {
    const mobile = width < 1100;
    const page = await browser.newPage({
        viewport: { width, height }, isMobile: mobile, hasTouch: mobile, locale: 'en-US',
    });
    const errors = [];
    page.on('pageerror', error => errors.push(error.stack));
    await page.goto(url);
    let frame = page.frameLocator('iframe');
    await frame.locator('#hide').check();
    await frame.locator('#continue').click();
    await frame.locator('#file').waitFor({ state: 'attached' });
    await frame.locator('#file').setInputFiles('assets/icon_512.png');
    const studio = frame.locator('#layer');
    await studio.waitFor({ state: 'visible' });
    const picker = page.waitForEvent('filechooser');
    await studio.click();
    await (await picker).setFiles('assets/icon_64.png');
    await page.waitForTimeout(400);
    if (mobile) {
        await page.touchscreen.tap(Math.floor(width / 2), Math.floor(height / 2));
    } else {
        await page.mouse.move(320, 240);
        await page.mouse.down();
        await page.mouse.move(530, 450, { steps: 10 });
        await page.mouse.up();
        await page.keyboard.press('Control+z');
        await page.keyboard.press('Control+Shift+z');
    }

    const png = page.waitForEvent('download');
    await frame.locator('#png').click();
    assert.deepEqual(readFileSync(await (await png).path()).subarray(0, 4),
        Buffer.from([0x89, 0x50, 0x4e, 0x47]));
    const download = page.waitForEvent('download');
    await frame.locator('#save').click();
    const project = join(root, 'test.sdraw');
    await (await download).saveAs(project);
    execFileSync('unzip', ['-tq', project]);
    const manifest = JSON.parse(execFileSync('unzip', ['-p', project, 'manifest.json']));
    assert.equal(manifest.project_name, 'icon_512.png');
    assert.equal(manifest.layers.length, 3);

    await page.reload();
    frame = page.frameLocator('iframe');
    const app = await page.locator('iframe').elementHandle();
    const content = await app.contentFrame();
    await content.waitForFunction(() => ready && get('oal__screen') === 0);
    assert.equal(await frame.locator('dialog').isVisible(), false);
    assert(await content.evaluate(() => [...h.files.keys()].some(path => path.endsWith('.sdraw'))));
    await frame.locator('#file').setInputFiles(project);
    await content.waitForFunction(() => get('oal__screen') === 3 && api.sd__has_doc());
    assert.deepEqual(errors, []);
    await page.close();
    console.log(`OK ${width}x${height}`);
}

async function main() {
    const archive = `utilitarios/itchio/Seadrawing-Web-${readFileSync('VERSION', 'utf8').trim()}-itchio.zip`;
    const root = mkdtempSync(join(tmpdir(), 'seadrawing-web-'));
    let browser;
    let server;
    try {
        execFileSync('unzip', ['-q', archive, '-d', join(root, 'app')]);
        const files = readdirSync(join(root, 'app'));
        assert(files.includes('index.html'));
        for (const file of files) {
            assert.deepEqual(readFileSync(join(root, 'app', file)), readFileSync(join('docs/web', file)));
        }
        writeFileSync(join(root, 'index.html'), '<!doctype html><style>*{margin:0;border:0}</style>' +
            '<iframe sandbox="allow-scripts allow-same-origin allow-downloads allow-popups" ' +
            'style="width:100vw;height:100dvh" src="app/"></iframe>');
        const mimeTypes = {
            '.html': 'text/html', '.js': 'text/javascript', '.wasm': 'application/wasm',
            '.png': 'image/png', '.ttf': 'font/ttf', '.txt': 'text/plain',
        };
        server = createServer((request, response) => {
            const path = request.url.split('?')[0];
            const file = path === '/' ? 'index.html' : path === '/app/' ? 'app/index.html' : path.slice(1);
            if (file !== 'index.html' && !(file.startsWith('app/') && files.includes(file.slice(4)))) {
                response.writeHead(404).end();
                return;
            }
            response.setHeader('Content-Type', mimeTypes[extname(file)] || 'application/octet-stream');
            response.end(readFileSync(join(root, file)));
        });
        await new Promise((resolve, reject) => server.once('error', reject).listen(0, '127.0.0.1', resolve));
        browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome' });
        for (const [width, height] of [[1200, 800], [390, 844], [1024, 768]]) {
            await check(browser, width, height, `http://127.0.0.1:${server.address().port}/`, root);
        }
    } finally {
        if (browser) await browser.close();
        if (server) server.close();
        rmSync(root, { recursive: true, force: true });
    }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
