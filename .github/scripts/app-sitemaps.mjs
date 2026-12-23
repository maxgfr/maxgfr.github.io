#!/usr/bin/env node
// Writes <built site>/sitemap-apps.xml: one index of the sitemaps of the apps served on
// the site's own subdomains, so that a search console is given a single address.
//
//   node .github/scripts/app-sitemaps.mjs <built site>
//
// The apps and their addresses come from data/projects.json, rebuilt every day. An app
// joins the index when its homepage becomes https://<app>.maxgfr.fr/: each of those
// publishes a sitemap.xml at its root.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = process.argv[2];
if (!out) throw new Error('usage: app-sitemaps.mjs <built site>');

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const { repos } = JSON.parse(readFileSync(join(root, 'data', 'projects.json'), 'utf8'));
const hosts = new Set();
for (const { home } of repos) {
  const host = home && URL.canParse(home) ? new URL(home).hostname : '';
  if (host.endsWith('.maxgfr.fr')) hosts.add(host);
}
if (!hosts.size) throw new Error('No app on a subdomain in data/projects.json: refusing to publish an empty index.');

const list = [...hosts].sort().map((host) => `<sitemap><loc>https://${host}/sitemap.xml</loc></sitemap>`);
writeFileSync(
  join(resolve(out), 'sitemap-apps.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${list.join('\n')}
</sitemapindex>
`,
);
console.log(`${list.length} app sitemaps listed`);
