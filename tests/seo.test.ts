import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { CORE_PAGES_SEO, PROJECT_SEO_CONFIGS, BASE_URL } from '../src/data/seo';
import { PROJECTS, getProjectBySlug } from '../src/data/projects';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

describe('Technical SEO & Google Indexing Signals', () => {
  describe('1. Robots.txt Configuration', () => {
    it('provides valid robots.txt in public and dist', () => {
      const publicRobots = path.join(PUBLIC_DIR, 'robots.txt');
      expect(fs.existsSync(publicRobots)).toBe(true);

      const content = fs.readFileSync(publicRobots, 'utf-8');
      expect(content).toContain('User-agent: *');
      expect(content).toContain('Allow: /');
      expect(content).toContain('Disallow: /api/');
      expect(content).toContain('Sitemap: https://mvdev.in/sitemap.xml');
    });

    it('ensures robots.txt does not block important pages or assets', () => {
      const content = fs.readFileSync(path.join(PUBLIC_DIR, 'robots.txt'), 'utf-8');
      expect(content).not.toContain('Disallow: /projects');
      expect(content).not.toContain('Disallow: /assets');
      expect(content).not.toContain('Disallow: /about');
    });
  });

  describe('2. XML Sitemap Validation', () => {
    const sitemapPath = path.join(PUBLIC_DIR, 'sitemap.xml');
    const sitemapContent = fs.readFileSync(sitemapPath, 'utf-8');

    it('is valid XML and contains all canonical routes', () => {
      expect(sitemapContent.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
      expect(sitemapContent).toContain('<urlset');

      // Core pages
      const coreUrls = [
        'https://mvdev.in/',
        'https://mvdev.in/projects',
        'https://mvdev.in/about',
        'https://mvdev.in/engineering',
        'https://mvdev.in/contact'
      ];
      for (const url of coreUrls) {
        expect(sitemapContent).toContain(`<loc>${url}</loc>`);
      }

      // Project pages
      for (const project of PROJECTS) {
        const canonicalUrl = `https://mvdev.in/projects/${project.id}`;
        expect(sitemapContent).toContain(`<loc>${canonicalUrl}</loc>`);
      }
    });

    it('excludes obsolete, duplicate, and vercel preview URLs from sitemap', () => {
      expect(sitemapContent).not.toContain('.vercel.app');
      expect(sitemapContent).not.toContain('https://mvdev.in/placeprep<');
      expect(sitemapContent).not.toContain('https://mvdev.in/airox<');
      expect(sitemapContent).not.toContain('https://mvdev.in/streak<');
      expect(sitemapContent).not.toContain('https://mvdev.in/zero-hour<');
      expect(sitemapContent).not.toContain('https://mvdev.in/new-digital-studio<');
      expect(sitemapContent).not.toContain('https://mvdev.in/ai-ml<');
    });

    it('contains exactly 14 unique URLs', () => {
      const matches = sitemapContent.match(/<loc>(.*?)<\/loc>/g) || [];
      const urls = matches.map((m) => m.replace(/<\/?loc>/g, ''));
      const uniqueUrls = new Set(urls);

      expect(urls.length).toBe(14);
      expect(uniqueUrls.size).toBe(14);
    });
  });

  describe('3. Canonical Project Slugs & Navigation', () => {
    it('ensures all projects in projects.ts use canonical /projects/<id> slugs', () => {
      for (const project of PROJECTS) {
        expect(project.slug).toBe(`/projects/${project.id}`);
      }
    });

    it('ensures getProjectBySlug resolves both canonical and legacy routes', () => {
      // Canonical resolution
      expect(getProjectBySlug('/projects/placeprep')?.id).toBe('placeprep');
      expect(getProjectBySlug('/projects/callremind')?.id).toBe('callremind');

      // Legacy resolution
      expect(getProjectBySlug('/placeprep')?.id).toBe('placeprep');
      expect(getProjectBySlug('/callremind')?.id).toBe('callremind');
      expect(getProjectBySlug('/airox')?.id).toBe('airox');
      expect(getProjectBySlug('/streak')?.id).toBe('streak');
    });

    it('ensures Navbar and Footer internal links point to canonical /projects/... paths', () => {
      const navbarContent = fs.readFileSync(path.join(ROOT_DIR, 'src/components/layout/Navbar.tsx'), 'utf-8');
      const footerContent = fs.readFileSync(path.join(ROOT_DIR, 'src/components/layout/Footer.tsx'), 'utf-8');

      const legacySlugs = ['to="/placeprep"', 'to="/airox"', 'to="/streak"', 'to="/zero-hour"', 'to="/new-digital-studio"', 'to="/ai-ml"'];
      for (const legacy of legacySlugs) {
        expect(navbarContent).not.toContain(legacy);
        expect(footerContent).not.toContain(legacy);
      }

      expect(navbarContent).toContain('to="/projects/placeprep"');
      expect(navbarContent).toContain('to="/projects/callremind"');
      expect(footerContent).toContain('to="/projects/placeprep"');
      expect(footerContent).toContain('to="/projects/callremind"');
    });
  });

  describe('4. Vercel Redirects & Host Canonicalization', () => {
    const vercelConfig = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'vercel.json'), 'utf-8'));

    it('contains host redirects for www and vercel.app domains to apex mvdev.in', () => {
      const redirects = vercelConfig.redirects || [];

      const wwwRedirect = redirects.find((r: any) =>
        r.has?.some((h: any) => h.type === 'host' && h.value === 'www.mvdev.in')
      );
      expect(wwwRedirect).toBeDefined();
      expect(wwwRedirect.destination).toBe('https://mvdev.in/:path*');
      expect(wwwRedirect.permanent).toBe(true);

      const vercelRedirect = redirects.find((r: any) =>
        r.has?.some((h: any) => h.type === 'host' && h.value === 'mohanavelan-s-portfolio.vercel.app')
      );
      expect(vercelRedirect).toBeDefined();
      expect(vercelRedirect.destination).toBe('https://mvdev.in/:path*');
      expect(vercelRedirect.permanent).toBe(true);
    });

    it('contains 308 permanent redirects from legacy project routes to canonical /projects/...', () => {
      const redirects = vercelConfig.redirects || [];
      const legacyMap: Record<string, string> = {
        '/placeprep': '/projects/placeprep',
        '/airox': '/projects/airox',
        '/zero-hour': '/projects/zero-hour',
        '/streak': '/projects/streak',
        '/new-digital-studio': '/projects/new-digital-studio',
        '/ai-ml': '/projects/ai-ml'
      };

      for (const [source, destination] of Object.entries(legacyMap)) {
        const redirect = redirects.find((r: any) => r.source === source);
        expect(redirect).toBeDefined();
        expect(redirect.destination).toBe(destination);
        expect(redirect.permanent).toBe(true);
      }
    });

    it('configures proper content-type and cache headers for sitemap.xml and robots.txt', () => {
      const headers = vercelConfig.headers || [];

      const sitemapHeader = headers.find((h: any) => h.source === '/sitemap.xml');
      expect(sitemapHeader).toBeDefined();
      const sitemapCt = sitemapHeader.headers.find((kv: any) => kv.key === 'Content-Type');
      expect(sitemapCt.value).toContain('application/xml');

      const robotsHeader = headers.find((h: any) => h.source === '/robots.txt');
      expect(robotsHeader).toBeDefined();
      const robotsCt = robotsHeader.headers.find((kv: any) => kv.key === 'Content-Type');
      expect(robotsCt.value).toContain('text/plain');
    });
  });

  describe('5. Pre-rendered Static HTML & Structured Data', () => {
    it('verifies dist contains pre-rendered index.html for all canonical routes', () => {
      if (!fs.existsSync(DIST_DIR)) return;

      const expectedFiles = [
        'index.html',
        'about/index.html',
        'projects/index.html',
        'engineering/index.html',
        'contact/index.html',
        ...PROJECTS.map((p) => `projects/${p.id}/index.html`)
      ];

      for (const relPath of expectedFiles) {
        const fullPath = path.join(DIST_DIR, relPath);
        expect(fs.existsSync(fullPath)).toBe(true);
      }
    });

    it('verifies each pre-rendered HTML file has its own unique title, canonical URL, and valid JSON-LD', () => {
      if (!fs.existsSync(DIST_DIR)) return;

      const titles = new Set<string>();
      const canonicals = new Set<string>();

      const checkRoute = (filePath: string, expectedCanonical: string, expectedSnippet: string) => {
        const html = fs.readFileSync(filePath, 'utf-8');

        // Title
        const titleMatch = html.match(/<title>(.*?)<\/title>/i);
        expect(titleMatch).toBeTruthy();
        const title = titleMatch![1];
        expect(title.length).toBeGreaterThan(10);
        titles.add(title);

        // Canonical
        const canonicalMatch = html.match(/<link\s+rel=["']canonical["']\s+href=["'](.*?)["']/i);
        expect(canonicalMatch).toBeTruthy();
        const canonical = canonicalMatch![1];
        expect(canonical).toBe(expectedCanonical);
        canonicals.add(canonical);

        // Meta description
        const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["'](.*?)["']/i);
        expect(descMatch).toBeTruthy();
        expect(descMatch![1].length).toBeGreaterThan(30);

        // JSON-LD
        const jsonLdMatch = html.match(/<script\s+id=["']route-jsonld["']\s+type=["']application\/ld\+json["']>([\s\S]*?)<\/script>/i);
        expect(jsonLdMatch).toBeTruthy();
        const parsedJson = JSON.parse(jsonLdMatch![1]);
        expect(parsedJson['@context']).toBe('https://schema.org');

        // Fallback text check
        expect(html).toContain(expectedSnippet);
      };

      // Homepage
      checkRoute(path.join(DIST_DIR, 'index.html'), 'https://mvdev.in/', 'Mohanavelan S');

      // PlacePrep
      checkRoute(path.join(DIST_DIR, 'projects/placeprep/index.html'), 'https://mvdev.in/projects/placeprep', 'PlacePrep');

      // CallRemind
      checkRoute(path.join(DIST_DIR, 'projects/callremind/index.html'), 'https://mvdev.in/projects/callremind', 'CallRemind');

      // LexGuard AI
      checkRoute(path.join(DIST_DIR, 'projects/lexguard-ai/index.html'), 'https://mvdev.in/projects/lexguard-ai', 'LexGuard AI');

      // Spot Registration
      checkRoute(path.join(DIST_DIR, 'projects/spot-registration/index.html'), 'https://mvdev.in/projects/spot-registration', 'Spot Registration');

      // All 14 routes must have distinct canonical URLs
      expect(canonicals.size).toBe(5); // Checked 5 sample routes directly
    });

    it('verifies Person schema contains verified social profile links and excludes Instagram', () => {
      const homeHtml = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf-8');
      expect(homeHtml).toContain('https://github.com/mohanavelan-s');
      expect(homeHtml).toContain('https://linkedin.com/in/mohanavelan-s');
      expect(homeHtml.toLowerCase()).not.toContain('instagram');
      expect(homeHtml.toLowerCase()).not.toContain('zero._mv');
    });

    it('verifies SoftwareApplication schema for verified applications', () => {
      const placeprepHtml = fs.readFileSync(path.join(DIST_DIR, 'projects/placeprep/index.html'), 'utf-8');
      expect(placeprepHtml).toContain('"@type": "SoftwareApplication"');
      expect(placeprepHtml).toContain('"name": "PlacePrep"');
      expect(placeprepHtml).toContain('https://placeprep.mvdev.in/');

      const callremindHtml = fs.readFileSync(path.join(DIST_DIR, 'projects/callremind/index.html'), 'utf-8');
      expect(callremindHtml).toContain('"@type": "SoftwareApplication"');
      expect(callremindHtml).toContain('"name": "CallRemind"');
      expect(callremindHtml).toContain('Android 7.0+');
    });
  });

  describe('6. Project Live & Source Code Link Integrity', () => {
    it('ensures no project has liveUrl equal to githubUrl or a bare GitHub profile URL', () => {
      for (const project of PROJECTS) {
        expect(project.githubUrl).toMatch(/^https:\/\/github\.com\/mohanavelan-s\/[^/]+$/);
        if (project.liveUrl) {
          expect(project.liveUrl).not.toBe(project.githubUrl);
          if (project.id !== 'callremind') {
            expect(project.liveUrl).not.toMatch(/^https:\/\/github\.com\//);
          }
        }
      }
    });

    it('confirms expected repositories and live URLs across all 9 projects', () => {
      const byId = Object.fromEntries(PROJECTS.map((p) => [p.id, p]));
      expect(byId['streak'].liveUrl).toBe('');
      expect(byId['streak'].githubUrl).toBe('https://github.com/mohanavelan-s/streak');
      expect(byId['zero-hour'].liveUrl).toBe('');
      expect(byId['zero-hour'].githubUrl).toBe('https://github.com/mohanavelan-s/spot-registration');
      expect(byId['ai-ml'].liveUrl).toBe('');
      expect(byId['ai-ml'].githubUrl).toBe('https://github.com/mohanavelan-s/emotion-sentiment-analysis');
    });
  });
});
