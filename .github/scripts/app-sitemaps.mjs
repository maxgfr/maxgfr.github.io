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
// publishes a sitemap.xml at its root.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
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

const site = 'https://maxgfr.fr';
const sorted = [...hosts].sort();
const write = (name, xml) => writeFileSync(join(resolve(out), name), `<?xml version="1.0" encoding="UTF-8"?>\n${xml}\n`);

// The preview is /og.png, except for these.
const previews = { ephemeral: 'site/og.png', troupe: 'social.png' };
const pictures = sorted.map((host) => {
  const app = host.slice(0, -'.maxgfr.fr'.length);
  const urls = [`https://${host}/${previews[app] ?? 'og.png'}`];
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

const list = [`${site}/sitemap-images.xml`, ...sorted.map((host) => `https://${host}/sitemap.xml`)];
write(
  'sitemap-apps.xml',
  `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${list.map((url) => `<sitemap><loc>${url}</loc></sitemap>`).join('\n')}
</sitemapindex>`,
);
console.log(`${sorted.length} apps listed`);
