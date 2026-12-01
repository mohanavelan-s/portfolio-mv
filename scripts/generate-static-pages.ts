/**
 * Static Route Generator for Search Discoverability & SEO
 * Runs post-build to generate individual HTML files with server-accessible metadata,
 * exact canonical URLs, Open Graph / Twitter tags, Schema.org JSON-LD, and semantic HTML fallback.
 */

import fs from 'fs';
import path from 'path';
import { CORE_PAGES_SEO, getProjectSeo, BASE_URL } from '../src/data/seo';
import { PROJECTS } from '../src/data/projects';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const BASE_HTML_PATH = path.join(DIST_DIR, 'index.html');

if (!fs.existsSync(BASE_HTML_PATH)) {
  console.error('[SEO Pre-render] Error: dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const templateHtml = fs.readFileSync(BASE_HTML_PATH, 'utf-8');

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildSemanticFallback(routePath: string, title: string, description: string, project?: any): string {
  if (project) {
    const techItems = (project.techStack || [])
      .flatMap((t: any) => t.skills || [])
      .map((skill: string) => `<li>${escapeHtml(skill)}</li>`)
      .join('');

    const highlights = (project.architecture?.highlights || [])
      .map((h: string) => `<li>${escapeHtml(h)}</li>`)
      .join('');

    return `
<div id="root">
  <article style="max-width: 1200px; margin: 0 auto; padding: 2rem 1rem; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
    <nav aria-label="Breadcrumb" style="font-size: 0.875rem; margin-bottom: 1.5rem;">
      <a href="/">Home</a> &gt; <a href="/projects">Projects</a> &gt; <span>${escapeHtml(project.title)}</span>
    </nav>
    <header style="margin-bottom: 2rem;">
      <p style="text-transform: uppercase; letter-spacing: 0.1em; font-size: 0.8rem; color: #666; margin: 0;">${escapeHtml(project.kicker || 'Case Study')}</p>
      <h1 style="font-size: 2.25rem; font-weight: 700; margin: 0.5rem 0;">${escapeHtml(project.title)}</h1>
      <p style="font-size: 1.125rem; color: #444; max-width: 800px;">${escapeHtml(project.tagline || description)}</p>
    </header>
    <section style="margin-bottom: 2rem;">
      <h2 style="font-size: 1.5rem; font-weight: 600;">System Overview</h2>
      <p style="line-height: 1.6; color: #333;">${escapeHtml(project.summary || description)}</p>
    </section>
    ${project.problem ? `
    <section style="margin-bottom: 2rem;">
      <h2 style="font-size: 1.5rem; font-weight: 600;">The Problem</h2>
      <p style="line-height: 1.6; color: #333;">${escapeHtml(project.problem)}</p>
    </section>` : ''}
    ${project.solution ? `
    <section style="margin-bottom: 2rem;">
      <h2 style="font-size: 1.5rem; font-weight: 600;">The Solution</h2>
      <p style="line-height: 1.6; color: #333;">${escapeHtml(project.solution)}</p>
    </section>` : ''}
    ${highlights ? `
    <section style="margin-bottom: 2rem;">
      <h2 style="font-size: 1.5rem; font-weight: 600;">Architectural Highlights</h2>
      <ul style="line-height: 1.6; color: #333;">${highlights}</ul>
    </section>` : ''}
    ${techItems ? `
    <section style="margin-bottom: 2rem;">
      <h2 style="font-size: 1.5rem; font-weight: 600;">Technologies Used</h2>
      <ul style="display: flex; flex-wrap: wrap; gap: 0.5rem; list-style: none; padding: 0;">${techItems}</ul>
    </section>` : ''}
    <footer style="margin-top: 3rem; padding-top: 1.5rem; border-top: 1px solid #eee;">
      <a href="/projects" style="font-weight: 600; text-decoration: underline;">&larr; Back to All Projects</a>
    </footer>
  </article>
</div>`.trim();
  }

  // Fallback for core pages
  return `
<div id="root">
  <main style="max-width: 1200px; margin: 0 auto; padding: 2rem 1rem; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
    <h1 style="font-size: 2.25rem; font-weight: 700; margin-bottom: 1rem;">${escapeHtml(title)}</h1>
    <p style="font-size: 1.125rem; color: #444; line-height: 1.6; max-width: 800px;">${escapeHtml(description)}</p>
    <nav style="margin-top: 2rem; display: flex; gap: 1rem;">
      <a href="/">Home</a>
      <a href="/projects">Projects</a>
      <a href="/about">About</a>
      <a href="/engineering">Engineering</a>
      <a href="/contact">Contact</a>
    </nav>
  </main>
</div>`.trim();
}

function generateHtmlForRoute(seo: {
  path: string;
  canonicalUrl: string;
  title: string;
  description: string;
  ogType: string;
  ogImage: string;
  ogImageAlt: string;
  jsonLd: Record<string, any>;
}, project?: any): string {
  let html = templateHtml;

  // 1. Replace Title
  html = html.replace(/<title>.*?<\/title>/i, `<title>${escapeHtml(seo.title)}</title>`);

  // 2. Replace Meta Description
  html = html.replace(/<meta\s+name=["']description["'][^>]*>/i, `<meta name="description" content="${escapeHtml(seo.description)}" />`);

  // 3. Replace Canonical
  html = html.replace(/<link\s+rel=["']canonical["'][^>]*>/i, `<link rel="canonical" href="${escapeHtml(seo.canonicalUrl)}" />`);

  // 4. Replace OG tags
  html = html.replace(/<meta\s+property=["']og:title["'][^>]*>/i, `<meta property="og:title" content="${escapeHtml(seo.title)}" />`);
  html = html.replace(/<meta\s+property=["']og:description["'][^>]*>/i, `<meta property="og:description" content="${escapeHtml(seo.description)}" />`);
  html = html.replace(/<meta\s+property=["']og:url["'][^>]*>/i, `<meta property="og:url" content="${escapeHtml(seo.canonicalUrl)}" />`);
  html = html.replace(/<meta\s+property=["']og:type["'][^>]*>/i, `<meta property="og:type" content="${escapeHtml(seo.ogType)}" />`);
  html = html.replace(/<meta\s+property=["']og:image["'][^>]*>/i, `<meta property="og:image" content="${escapeHtml(seo.ogImage)}" />`);
  html = html.replace(/<meta\s+property=["']og:image:alt["'][^>]*>/i, `<meta property="og:image:alt" content="${escapeHtml(seo.ogImageAlt)}" />`);

  // 5. Replace Twitter tags
  html = html.replace(/<meta\s+name=["']twitter:title["'][^>]*>/i, `<meta name="twitter:title" content="${escapeHtml(seo.title)}" />`);
  html = html.replace(/<meta\s+name=["']twitter:description["'][^>]*>/i, `<meta name="twitter:description" content="${escapeHtml(seo.description)}" />`);
  html = html.replace(/<meta\s+name=["']twitter:image["'][^>]*>/i, `<meta name="twitter:image" content="${escapeHtml(seo.ogImage)}" />`);

  // 6. Replace JSON-LD
  const jsonLdString = JSON.stringify(seo.jsonLd, null, 2);
  html = html.replace(
    /<script\s+id=["']route-jsonld["']\s+type=["']application\/ld\+json["']>[\s\S]*?<\/script>/i,
    `<script id="route-jsonld" type="application/ld+json">\n${jsonLdString}\n    </script>`
  );

  // 7. Inject semantic fallback in <div id="root"></div> if present
  if (seo.path !== '/') {
    const semanticMarkup = buildSemanticFallback(seo.path, seo.title, seo.description, project);
    html = html.replace('<div id="root"></div>', semanticMarkup);
  }

  return html;
}

console.log('[SEO Pre-render] Starting static route generation...');

// 1. Process Core Pages
const corePages = Object.values(CORE_PAGES_SEO);
for (const page of corePages) {
  const pageHtml = generateHtmlForRoute(page);

  if (page.path === '/') {
    fs.writeFileSync(BASE_HTML_PATH, pageHtml, 'utf-8');
    console.log(`[SEO Pre-render] Updated: dist/index.html (/)`);
  } else {
    const targetDir = path.join(DIST_DIR, page.path.replace(/^\//, ''));
    fs.mkdirSync(targetDir, { recursive: true });
    const targetFile = path.join(targetDir, 'index.html');
    fs.writeFileSync(targetFile, pageHtml, 'utf-8');
    console.log(`[SEO Pre-render] Generated: ${path.relative(process.cwd(), targetFile)} (${page.path})`);
  }
}

// 2. Process Projects
for (const project of PROJECTS) {
  const projectSeo = getProjectSeo(project.id, project.title, project.summary, project.heroImage);
  const projectHtml = generateHtmlForRoute(projectSeo, project);

  const targetDir = path.join(DIST_DIR, 'projects', project.id);
  fs.mkdirSync(targetDir, { recursive: true });
  const targetFile = path.join(targetDir, 'index.html');
  fs.writeFileSync(targetFile, projectHtml, 'utf-8');
  console.log(`[SEO Pre-render] Generated: ${path.relative(process.cwd(), targetFile)} (${projectSeo.path})`);
}

// 3. Verify sitemap and robots in dist
const distSitemap = path.join(DIST_DIR, 'sitemap.xml');
const distRobots = path.join(DIST_DIR, 'robots.txt');

if (!fs.existsSync(distSitemap)) {
  fs.copyFileSync(path.resolve(process.cwd(), 'public/sitemap.xml'), distSitemap);
  console.log('[SEO Pre-render] Copied public/sitemap.xml to dist/sitemap.xml');
}

if (!fs.existsSync(distRobots)) {
  fs.copyFileSync(path.resolve(process.cwd(), 'public/robots.txt'), distRobots);
  console.log('[SEO Pre-render] Copied public/robots.txt to dist/robots.txt');
}

console.log('[SEO Pre-render] Completed successfully. All canonical routes prerendered.');
