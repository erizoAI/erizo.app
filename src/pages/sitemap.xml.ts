import { getCollection } from 'astro:content';

const SITE_URL = 'https://erizo.app'; // Cambia esto cuando tengas el dominio

export async function GET() {
  const posts = await getCollection('blog');
  
  const staticPages = [
    { url: '', priority: '1.0', changefreq: 'weekly' },
    { url: 'blog', priority: '0.9', changefreq: 'daily' },
    { url: 'faq', priority: '0.8', changefreq: 'monthly' },
    { url: 'contacto', priority: '0.7', changefreq: 'monthly' },
    { url: 'privacidad', priority: '0.3', changefreq: 'yearly' },
    { url: 'terminos', priority: '0.3', changefreq: 'yearly' },
    { url: 'cookies', priority: '0.3', changefreq: 'yearly' },
  ];

  const blogUrls = posts.map(post => ({
    url: `blog/${post.slug}`,
    lastmod: post.data.pubDate.toISOString().split('T')[0],
    priority: '0.6',
    changefreq: 'monthly'
  }));

  const allUrls = [...staticPages, ...blogUrls];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.map(page => `  <url>
    <loc>${SITE_URL}/${page.url}</loc>
    ${page.lastmod ? `<lastmod>${page.lastmod}</lastmod>` : `<lastmod>${new Date().toISOString().split('T')[0]}</lastmod>`}
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600'
    }
  });
}
