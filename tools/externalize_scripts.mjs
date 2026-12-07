// Devvit's CSP is script-src 'self': move every inline <script> into a file next to index.html.
import fs from 'node:fs';
import path from 'node:path';
const file = process.argv[2];
const dir = path.dirname(file);
let html = fs.readFileSync(file, 'utf8');
let n = 0;
html = html.replace(/<script(\s[^>]*)?>([\s\S]*?)<\/script>/g, (m, attrs = '', body) => {
  if (/\ssrc=/.test(attrs) || !body.trim()) return m;
  const type = /type=["']module["']/.test(attrs) ? ' type="module"' : '';
  const name = `inline-${n++}.js`;
  fs.writeFileSync(path.join(dir, name), body);
  return `<script${type} src="${name}"></script>`;
});
// preload hints with as="audio" are unsupported and ignored; drop them
html = html.replace(/<link rel="preload"[^>]*as="audio"[^>]*>\s*/g, '');
fs.writeFileSync(file, html);
console.log(`externalized ${n} inline script(s)`);
