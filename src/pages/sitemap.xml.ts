import { abs } from '../lib';
import { SOCIAL, SHOW_TODO } from '../consts';

export async function GET() {
  const urls = ['/', '/about/', ...(SOCIAL.length || SHOW_TODO ? ['/links/'] : [])].map((p) => `<url><loc>${abs(p)}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
