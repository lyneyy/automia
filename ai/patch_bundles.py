"""Menyuntikkan lib/model.json terbaru ke bundel siap pakai tanpa perlu npm install.

Bundel (local/*.mjs, local/public/app.js, website/dist/app.js) memuat salinan model.json saat build.
Script ini mencari objek model lama di setiap bundel dan menggantinya dengan isi lib/model.json,
lalu memperbarui versi cache service worker website agar PWA mengambil app.js terbaru.
Jika node_modules tersedia, cara resmi tetap: npm run build:local && npm run build:website.

Jalankan dari folder proyek: python ai/patch_bundles.py
"""
import json, re, hashlib
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
model = json.loads((ROOT / 'lib' / 'model.json').read_text(encoding='utf-8'))
payload = json.dumps(model, ensure_ascii=False, separators=(',', ':'))
BUNDLES = ['local/core.mjs', 'local/server.mjs', 'local/client-api.mjs', 'local/public/app.js', 'website/dist/app.js']
MARK = re.compile(r'\{\s*"?version"?:\s*"automia-[^"]+"')

for rel in BUNDLES:
    path = ROOT / rel
    src = path.read_text(encoding='utf-8')
    hits = list(MARK.finditer(src))
    if len(hits) != 1:
        raise SystemExit(f'{rel}: objek model ditemukan {len(hits)} kali, harus tepat 1.')
    start = hits[0].start(); depth = 0; i = start; in_str = False
    while True:
        ch = src[i]
        if in_str:
            if ch == '\\': i += 1
            elif ch == '"': in_str = False
        elif ch == '"': in_str = True
        elif ch in '{[': depth += 1
        elif ch in '}]':
            depth -= 1
            if depth == 0: break
        i += 1
    old = src[start:i + 1]
    if 'weights' not in old or 'vocabulary' not in old:
        raise SystemExit(f'{rel}: potongan yang ditemukan bukan objek model.')
    path.write_text(src[:start] + payload + src[i + 1:], encoding='utf-8')
    print(f'{rel}: model diganti ({len(old)} -> {len(payload)} karakter)')

# Versi cache service worker mengikuti hash isi, sama seperti website/build.mjs
out = ROOT / 'website' / 'dist'
h = hashlib.sha256()
for f in ['index.html', 'app.js', 'app.css', 'manifest.webmanifest', 'favicon.svg', 'offline.html',
          'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'fonts/montserrat.woff']:
    h.update((out / f).read_bytes())
version = h.hexdigest()[:16]
sw = (out / 'sw.js').read_text(encoding='utf-8')
if not re.search(r"const CACHE='[^']+';", sw): raise SystemExit('Penanda versi cache service worker tidak ditemukan.')
(out / 'sw.js').write_text(re.sub(r"const CACHE='[^']+';", f"const CACHE='automia-browser-{version}';", sw), encoding='utf-8')
print(f'website/dist/sw.js: cache automia-browser-{version}')
