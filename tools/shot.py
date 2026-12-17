#!/usr/bin/env python3
"""Screenshot helper: python3 tools/shot.py <url> <out.png> [width] [selector] [--light]
Prints console errors. Full page when no selector."""
import sys, asyncio
from playwright.async_api import async_playwright
async def main():
    url, out = sys.argv[1], sys.argv[2]
    w = int(sys.argv[3]) if len(sys.argv) > 3 and sys.argv[3].isdigit() else 1440
    sel = next((a for a in sys.argv[3:] if not a.isdigit() and not a.startswith('--')), None)
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": w, "height": 900})
        errs = []
        pg.on("console", lambda m: m.type == "error" and errs.append(m.text))
        pg.on("pageerror", lambda e: errs.append(str(e)))
        if "--light" in sys.argv: await pg.add_init_script("localStorage.setItem('theme','light')")
        await pg.goto(url, wait_until="networkidle")
        # scroll through to trigger reveals
        h = await pg.evaluate("document.body.scrollHeight")
        for y in range(0, h, 500):
            await pg.evaluate(f"window.scrollTo(0,{y})"); await pg.wait_for_timeout(120)
        await pg.wait_for_timeout(1200)
        if sel:
            el = pg.locator(sel).first; await el.scroll_into_view_if_needed(); await pg.wait_for_timeout(1500)
            await el.screenshot(path=out)
        else:
            await pg.evaluate("window.scrollTo(0,0)"); await pg.wait_for_timeout(600)
            await pg.screenshot(path=out, full_page=True)
        await b.close()
        print("console errors:", errs or "none")
asyncio.run(main())
