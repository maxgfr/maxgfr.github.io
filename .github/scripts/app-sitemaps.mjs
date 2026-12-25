#!/usr/bin/env node
// Writes <built site>/sitemap-apps.xml: one index of the sitemaps of the apps served on
// the site's own subdomains, so that a search console is given a single address. Next to
// it, sitemap-images.xml names the pictures of those apps: the preview each one publishes
// and its screenshot on this site. The index lists that file too.
//
//   node .github/scripts/app-sitemaps.mjs <built site>
//
// The apps and their addresses come from data/projects.json, rebuilt every day. An app
// joins the index when its homepage becomes https://<app>.maxgfr.fr/: each of those
// publishes a sitemap.xml at its root, except the ones named below. A homepage in http://
// has no certificate yet: its https:// address does not answer.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = process.argv[2];
if (!out) throw new Error('usage: app-sitemaps.mjs <built site>');

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const { repos } = JSON.parse(readFileSync(join(root, 'data', 'projects.json'), 'utf8'));
const hosts = new Set();
for (const { home } of repos) {
  const { protocol, hostname } = home && URL.canParse(home) ? new URL(home) : {};
  if (protocol === 'https:' && hostname.endsWith('.maxgfr.fr')) hosts.add(hostname);
}
if (!hosts.size) throw new Error('No app on a subdomain in data/projects.json: refusing to publish an empty index.');

const site = 'https://maxgfr.fr';
const sorted = [...hosts].sort();
const write = (name, xml) => writeFileSync(join(resolve(out), name), `<?xml version="1.0" encoding="UTF-8"?>\n${xml}\n`);

// The preview is /og.png, except for these; null is for an app that publishes none.
const previews = { brutifi: 'assets/og.png', ephemeral: 'site/og.png', rshc: 'assets/og.png', troupe: 'social.png', unmark: null };
const pictures = sorted.map((host) => {
  const app = host.slice(0, -'.maxgfr.fr'.length);
  const preview = app in previews ? previews[app] : 'og.png';
  const urls = preview ? [`https://${host}/${preview}`] : [];
  if (existsSync(join(root, 'static', 'apps', `${app}.webp`))) urls.push(`${site}/apps/${app}.webp`);
  const images = urls.map((url) => `<image:image><image:loc>${url}</image:loc></image:image>`);
  return `<url><loc>https://${host}/</loc>${images.join('')}</url>`;
});
write(
  'sitemap-images.xml',
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${pictures.join('\n')}
</urlset>`,
);

const noSitemap = new Set(['unmark.maxgfr.fr']);
const withSitemap = sorted.filter((host) => !noSitemap.has(host));
const list = [`${site}/sitemap-images.xml`, ...withSitemap.map((host) => `https://${host}/sitemap.xml`)];
write(
  'sitemap-apps.xml',
  `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${list.map((url) => `<sitemap><loc>${url}</loc></sitemap>`).join('\n')}
</sitemapindex>`,
);
console.log(`${sorted.length} apps listed`);
