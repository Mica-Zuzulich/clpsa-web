/**
 * Post-build: agrega `script-src` con los hashes sha256 de los scripts inline
 * de cada página prerenderizada a la meta Content-Security-Policy. Así no hace
 * falta 'unsafe-inline' en script-src, y corre solo en cada `pnpm build`.
 *
 * Los scripts con `src` quedan cubiertos por 'self'. Los bloques de datos
 * (type="application/ld+json") no se ejecutan, así que no necesitan hash.
 */
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const ROOT = 'build/client';
const META_RE = /(<meta http-equiv="Content-Security-Policy" content=")([^"]*)(")/;
const SCRIPT_RE = /<script\b([^>]*)>([\s\S]*?)<\/script>/g;

async function* htmlFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(path);
    else if (entry.name.endsWith('.html')) yield path;
  }
}

function inlineScriptHashes(html) {
  const hashes = new Set();
  for (const [, attributes, body] of html.matchAll(SCRIPT_RE)) {
    if (/\bsrc\s*=/.test(attributes)) continue;
    if (/type\s*=\s*["']application\/(ld\+)?json["']/.test(attributes)) continue;
    if (body.trim() === '') continue;
    hashes.add(`'sha256-${createHash('sha256').update(body, 'utf8').digest('base64')}'`);
  }
  return [...hashes];
}

let pages = 0;
let scripts = 0;
for await (const file of htmlFiles(ROOT)) {
  const html = await readFile(file, 'utf8');
  const meta = META_RE.exec(html);
  if (!meta) continue;

  const hashes = inlineScriptHashes(html);
  scripts += hashes.length;
  const scriptSrc = `script-src 'self'${hashes.map((h) => ` ${h}`).join('')}`.replaceAll(
    "'",
    '&#x27;'
  );
  const policy = meta[2].replace(/;?\s*script-src[^;]*/, '');
  await writeFile(file, html.replace(META_RE, `$1${policy}; ${scriptSrc}$3`), 'utf8');
  pages += 1;
}

console.log(`CSP: ${scripts} script hashes added across ${pages} pages.`);
