"""Run with Python Playwright and Chrome, from the repository root."""
import json
import os
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile

from playwright.sync_api import sync_playwright


def check(browser, width, height, url, root):
    mobile = width < 1100
    page = browser.new_page(viewport={"width": width, "height": height},
                            is_mobile=mobile, has_touch=mobile, locale="en-US")
    errors = []
    page.on("pageerror", lambda error: errors.append(error.stack))
    page.goto(url)
    frame = page.frames[1]
    frame.locator("#hide").check()
    frame.click("#continue")
    frame.wait_for_function('get("oal__screen") === 0')
    frame.set_input_files("#file", "assets/icon_512.png")
    frame.wait_for_function('get("oal__screen") === 3')
    with page.expect_file_chooser() as picker:
        frame.click("#layer")
    picker.value.set_files("assets/icon_64.png")
    page.wait_for_timeout(400)
    if mobile:
        page.touchscreen.tap(width // 2, height // 2)
    else:
        page.mouse.move(320, 240)
        page.mouse.down()
        page.mouse.move(530, 450, steps=10)
        page.mouse.up()
        page.keyboard.press("Control+z")
        page.keyboard.press("Control+Shift+z")
    with page.expect_download() as download:
        frame.click("#png")
    assert download.value.path().read_bytes().startswith(b"\x89PNG")
    with page.expect_download() as download:
        frame.click("#save")
    project = root / "test.sdraw"
    download.value.save_as(project)
    with ZipFile(project) as saved:
        assert saved.testzip() is None
        manifest = json.loads(saved.read("manifest.json"))
        assert manifest["project_name"] == "icon_512.png"
        assert len(manifest["layers"]) == 3
    page.reload()
    frame = page.frames[1]
    frame.wait_for_function('ready && get("oal__screen") === 0')
    assert not frame.locator("dialog").is_visible()
    assert frame.evaluate('Array.from(h.files.keys()).some(k=>k.endsWith(".sdraw"))')
    frame.set_input_files("#file", project)
    frame.wait_for_function('get("oal__screen") === 3 && api.sd__has_doc()')
    assert not errors, errors
    page.close()
    print(f"OK {width}x{height}")


if __name__ == "__main__":
    version = Path("VERSION").read_text().strip()
    with TemporaryDirectory() as folder, sync_playwright() as pw:
        root = Path(folder)
        with ZipFile(f"utilitarios/itchio/Seadrawing-Web-{version}-itchio.zip") as app:
            assert "index.html" in app.namelist()
            for name in app.namelist():
                assert app.read(name) == (Path("docs/web") / name).read_bytes()
            app.extractall(root / "app")
        (root / "index.html").write_text(
            '<!doctype html><style>*{margin:0;border:0}</style>'
            '<iframe sandbox="allow-scripts allow-same-origin allow-downloads allow-popups" '
            'style="width:100vw;height:100dvh" src="app/"></iframe>')
        server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=folder))
        threading.Thread(target=server.serve_forever, daemon=True).start()
        browser = pw.chromium.launch(executable_path=os.getenv("CHROME", "/usr/bin/google-chrome"))
        for w, h in [(1200, 800), (390, 844), (1024, 768)]:
            check(browser, w, h, f"http://127.0.0.1:{server.server_port}/", root)
        browser.close()
        server.shutdown()
