import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFile} from 'node:fs/promises';

const assets = ['index.html', 'app.js', 'style.css', 'config.js', '.nojekyll'];
const allowed = new Set([...assets, 'README.md', 'scripts/check.mjs', '.github/workflows/verify.yml']);
const tracked = execFileSync('git', ['ls-files', '-z'], {encoding: 'utf8'}).split('\0').filter(Boolean);
assert.ok(tracked.length, 'Check a real repository checkout.');
for (const path of tracked) assert.ok(allowed.has(path), `Unexpected public file: ${path}`);

for (const path of assets) {
  const source = await readFile(path, 'utf8');
  assert.ok(!/data:image\/[a-z0-9.+-]+;base64,[a-z0-9+/=]{80}/i.test(source), `${path} contains an embedded image.`);
}
for (const path of ['app.js', 'config.js']) execFileSync(process.execPath, ['--check', '--input-type=module'], {input: await readFile(path)});

const config = await readFile('config.js', 'utf8');
assert.equal(config, 'export const API_BASE="https://yeyyyoqxhgnpvellanfc.supabase.co/functions/v1/film-shelf-voting";\n');
const html = await readFile('index.html', 'utf8');
assert.ok(html.includes('src="./app.js"') && html.includes('href="./style.css"'), 'Keep assets relative to the Pages subpath.');
assert.ok(html.includes("script-src 'self'"), 'No external or inline scripts.');
assert.ok(html.includes("connect-src 'self' https://yeyyyoqxhgnpvellanfc.supabase.co"), 'Only the public voting service may receive requests.');
assert.ok(!html.includes('unsafe-inline') && !html.includes('unsafe-eval') && !html.includes('*'), 'Do not loosen the page policy.');
assert.equal(await readFile('.nojekyll', 'utf8'), '');
console.log('Public webpage checks passed: syntax, asset allowlist, public API configuration and network policy.');
