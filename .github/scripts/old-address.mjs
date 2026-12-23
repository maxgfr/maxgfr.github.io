#!/usr/bin/env node
// What https://maxgfr.github.io/ serves now that the site lives at https://maxgfr.fr/.
//
//   node .github/scripts/old-address.mjs <built site> <out>
//
// GitHub Pages has no redirects to configure, so each page becomes a tiny one that
// sends the visitor on: the refresh at 0 seconds and the canonical address are what
// search engines read as a permanent move. The query and the #fragment follow
// through the script. Kept as they are, because a program or a saved link asks for
// them by address: the CV PDFs, the feeds, and /move/, which can only read what the
// apps stored on this origin from this origin.
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';

const NEW = 'https://maxgfr.fr';
const [built, out] = process.argv.slice(2).map((p) => resolve(p));
if (!built || !out || built === out) throw new Error('usage: old-address.mjs <built site> <out>');

const page = (url) => `<!doctype html>
<html lang="${url.startsWith(`${NEW}/en/`) ? 'en' : 'fr'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Maxime Golfier</title>
<link rel="canonical" href="${url}">
<meta http-equiv="refresh" content="0; url=${url}">
<script>location.replace(${JSON.stringify(url)} + location.search + location.hash)</script>
</head>
<body><p><a href="${url}">${url}</a></p></body>
</html>
`;

// GitHub shows this for anything it does not find here. No refresh: the address may
// be a project that is gone, and maxgfr.fr would know nothing about it either.
const missing = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>404 | Maxime Golfier</title>
<style>:root{color-scheme:light dark}body{max-width:36rem;margin:15vh auto;padding:0 1.25rem;font:1.0625rem/1.6 system-ui,sans-serif}</style>
</head>
<body>
<h1>Nothing here</h1>
<p>This site moved to <a href="${NEW}/">maxgfr.fr</a>, and most apps to an address of their own: the
<a href="${NEW}/en/projects-list/">list of projects</a> has them all.</p>
</body>
</html>
`;

function* files(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* files(path);
    else yield relative(built, path).split(sep).join('/');
  }
}

rmSync(out, { recursive: true, force: true });
let moved = 0;
for (const file of files(built)) {
  const target = join(out, file);
  mkdirSync(dirname(target), { recursive: true });
  if (file === '404.html') writeFileSync(target, missing);
  else if (file.startsWith('move/')) cpSync(join(built, file), target);
  else if (file.endsWith('.html')) {
    writeFileSync(target, page(`${NEW}/${file.replace(/index\.html$/, '')}`));
    moved += 1;
  } else if (/\.pdf$|atom\.xml$|^favicon\./.test(file)) cpSync(join(built, file), target);
}
// Cursus is the one app that keeps its address here, and only a robots.txt at the root is read.
writeFileSync(
  join(out, 'robots.txt'),
  'User-agent: *\nAllow: /\n\nSitemap: https://maxgfr.github.io/cursus/sitemap.xml\n',
);
// Proof for Google Search Console that this address is ours. Removing it ends the proof.
const proof = 'google2fd16212e7f6f816.html';
writeFileSync(join(out, proof), `google-site-verification: ${proof}`);

if (moved < 20 || !readFileSync(join(out, 'move/apps.js'), 'utf8').includes('loyalty-card-vault')) {
  throw new Error(`Only ${moved} pages, or no /move/: refusing to publish that.`);
}
console.log(`${moved} pages now lead to ${NEW}`);
