import { createFileRoute } from '@tanstack/react-router'
import { supabase } from '@/integrations/supabase/client'
import { SITE } from '@/lib/constants'
import { BLOG_POSTS } from '@/content/blog-posts'

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: async () => {
        const baseUrl = SITE.baseUrl || 'https://www.egg-rate.today';
        
        const [states, cities, posts, pages] = await Promise.all([
          supabase.from('states').select('slug, updated_at').eq('status', 'active'),
          supabase.from('cities').select('slug, updated_at').eq('status', 'active'),
          supabase.from('posts').select('slug, updated_at').eq('is_published', true),
          supabase.from('pages').select('slug, updated_at').eq('is_published', true)
        ]);

        let xml = '<?xml version="1.0" encoding="UTF-8"?>';
        xml += '\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';

        // Home
        xml += `
  <url>
    <loc>${baseUrl}/</loc>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>`;

        // Key static pages
        const staticPaths: [string, string, string][] = [
          ['/egg-rate-today', 'daily', '0.9'],
          ['/states', 'daily', '0.8'],
          ['/cities', 'daily', '0.8'],
          ['/egg-price-calculator', 'weekly', '0.8'],
          ['/egg-rate-history', 'daily', '0.7'],
          ['/trends', 'daily', '0.7'],
          ['/guides', 'weekly', '0.7'],
          ['/guides/what-is-necc-egg-rate', 'monthly', '0.6'],
          ['/guides/tray-and-peti-price-calculation', 'monthly', '0.6'],
          ['/guides/wholesale-vs-retail-egg-price', 'monthly', '0.6'],
          ['/hindi', 'daily', '0.8'],
          ['/blog', 'weekly', '0.6'],
          ['/about', 'monthly', '0.4'],
          ['/contact', 'monthly', '0.4'],
        ];
        staticPaths.forEach(([path, freq, priority]) => {
          xml += `\n  <url>\n    <loc>${baseUrl}${path}</loc>\n    <changefreq>${freq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
        });

        // States
        states.data?.forEach(s => {
          xml += `
  <url>
    <loc>${baseUrl}/state/${s.slug}</loc>
    <lastmod>${(s.updated_at || new Date().toISOString()).split('T')[0]}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>`;
        });

        // Cities
        cities.data?.forEach(c => {
          xml += `
  <url>
    <loc>${baseUrl}/city/${c.slug}</loc>
    <lastmod>${(c.updated_at || new Date().toISOString()).split('T')[0]}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.7</priority>
  </url>`;
        });

        // Hindi city pages + city history pages
        cities.data?.forEach(c => {
          const lastmod = (c.updated_at || new Date().toISOString()).split('T')[0];
          xml += `\n  <url>\n    <loc>${baseUrl}/hindi/city/${c.slug}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>0.6</priority>\n  </url>`;
          xml += `\n  <url>\n    <loc>${baseUrl}/city/${c.slug}/egg-rate-history</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>0.5</priority>\n  </url>`;
        });

        // Blog Posts (DB + code-managed, deduped by slug; code wins)
        const blogSlugs = new Map<string, string>();
        posts.data?.forEach(p => blogSlugs.set(p.slug, (p.updated_at || new Date().toISOString()).split('T')[0]));
        BLOG_POSTS.forEach(p => blogSlugs.set(p.slug, (p.updatedAt || p.publishedAt).split('T')[0]));
        [...blogSlugs.entries()].forEach(([slug, lastmod]) => {
          xml += `\n  <url>\n    <loc>${baseUrl}/blog/${slug}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.6</priority>\n  </url>`;
        });

        // Static Pages
        pages.data?.forEach(p => {
          xml += `
  <url>
    <loc>${baseUrl}/${p.slug}</loc>
    <lastmod>${(p.updated_at || new Date().toISOString()).split('T')[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.3</priority>
  </url>`;
        });

        xml += '\n</urlset>';

        return new Response(xml, {
          headers: {
            'Content-Type': 'application/xml',
            'Cache-Control': 'public, max-age=3600',
          },
        })
      },
    },
  },
})
