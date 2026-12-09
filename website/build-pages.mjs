// Builds a copy of website/dist that runs under a sub-path, for GitHub Pages (https://<user>.github.io/<repo>/).
// Usage: node website/build-pages.mjs [/automia/]   -> output in website/pages-dist
import {cpSync, readFileSync, writeFileSync, rmSync, existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const BASE = (process.argv[2] || '/automia/').replace(/\/?$/, '/');
const src = path.join(root, 'website/dist'), out = path.join(root, 'website/pages-dist');
if (!existsSync(path.join(src, 'index.html'))) throw Error('Run npm run build:website first.');
rmSync(out, {recursive: true, force: true});
cpSync(src, out, {recursive: true});
const edit = (file, fn) => { const p = path.join(out, file); const before = readFileSync(p, 'utf8'); const after = fn(before); if (after === before) throw Error(`${file}: nothing rewritten`); writeFileSync(p, after); };

edit('index.html', s => s.replace(/(href|src)="\//g, `$1="${BASE}`));
edit('app.css', s => s.replace(/url\(\//g, `url(${BASE}`));
edit('app.js', s => s.replace('"/sw.js?mode=browser"', `"${BASE}sw.js?mode=browser"`));
edit('sw.js', s => s.replace(/'\/(?=[a-zA-Z'])/g, `'${BASE}`));
edit('manifest.webmanifest', s => {
  const m = JSON.parse(s);
  m.id = m.start_url = m.scope = BASE;
  m.icons = m.icons.map(i => ({...i, src: BASE + i.src.replace(/^\//, '')}));
  return JSON.stringify(m, null, 2);
});
const offline = path.join(out, 'offline.html');
writeFileSync(offline, readFileSync(offline, 'utf8').replace(/(href|src)="\//g, `$1="${BASE}`).replace(/url\(\//g, `url(${BASE}`));
writeFileSync(path.join(out, '.nojekyll'), '');
writeFileSync(path.join(out, '404.html'), readFileSync(path.join(out, 'index.html')));
console.log(`GitHub Pages build ready in website/pages-dist (base ${BASE}).`);
