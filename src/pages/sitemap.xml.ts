import { releases, pendingReleases } from '../data/catalog';
import { pages, href } from '../data/site';

// Static guides in public/ are independent articles, not language variants.
const guides = ['/anime-music-goods/', '/ja/headphones/'];

export function GET() {
  const site = import.meta.env.PUBLIC_SITE_URL;
  const tracks = [...releases, ...pendingReleases];
  const localized = (['en', 'ja'] as const).flatMap(lang => {
    const base = href(lang, 'home');
    return [
      base + 'rankings/',
      ...pages.map(page => href(lang, page)),
      ...tracks.map(track => base + 'music/' + track.id + '/'),
    ];
  });
  const urls = site ? [...localized, ...guides].map(path =>
    '<url><loc>' + new URL(path, site).href.replaceAll('&', '&amp;') + '</loc></url>'
  ).join('') : '';
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls + '</urlset>',
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
  );
}
