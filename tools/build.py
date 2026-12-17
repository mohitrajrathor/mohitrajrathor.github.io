#!/usr/bin/env python3
"""Assemble index.html from src/shell.html + src/partials/*.html.
Each partial NAME may ship assets/css/NAME.css and assets/js/NAME.js; they are linked automatically."""
import pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
shell = (ROOT / "src/shell.html").read_text()
names = re.findall(r"<!-- @partial (\w+) -->", shell)
styles, scripts = [], []
for n in names:
    p = ROOT / f"src/partials/{n}.html"
    body = p.read_text() if p.exists() else f"<!-- missing partial: {n} -->"
    if not p.exists(): print(f"warning: missing {p}", file=sys.stderr)
    shell = shell.replace(f"<!-- @partial {n} -->", body.strip() + "\n")
    if (ROOT / f"assets/css/{n}.css").exists(): styles.append(f'  <link rel="stylesheet" href="assets/css/{n}.css" />')
    if (ROOT / f"assets/js/{n}.js").exists(): scripts.append(f'  <script src="assets/js/{n}.js" defer></script>')
shell = shell.replace("  <!-- @styles -->", "\n".join(styles)).replace("  <!-- @scripts -->", "\n".join(scripts))
(ROOT / "index.html").write_text(shell)
print(f"built index.html: {len(names)} partials, {len(styles)} css, {len(scripts)} js")
