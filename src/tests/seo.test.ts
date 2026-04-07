// tests/seo.test.ts — Unit tests for SEO configuration (SCRUM-9)
// Verifies sitemap config, robots.txt, metatags structure and OG image existence

import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'fs';
import { resolve } from 'path';

const publicDir = resolve(process.cwd(), 'public');
const rootDir = resolve(process.cwd());

describe('SEO — robots.txt', () => {
  it('robots.txt exists in public directory', () => {
    expect(existsSync(resolve(publicDir, 'robots.txt'))).toBe(true);
  });

  it('robots.txt allows all user agents', () => {
    const content = readFileSync(resolve(publicDir, 'robots.txt'), 'utf-8');
    expect(content).toContain('User-agent: *');
    expect(content).toContain('Allow: /');
  });

  it('robots.txt references sitemap', () => {
    const content = readFileSync(resolve(publicDir, 'robots.txt'), 'utf-8');
    expect(content).toContain('Sitemap:');
    expect(content).toContain('sitemap-index.xml');
  });
});

describe('SEO — Open Graph image', () => {
  it('og-image file exists in public directory', () => {
    expect(existsSync(resolve(publicDir, 'og-image.png'))).toBe(true);
  });
});

describe('SEO — favicon', () => {
  it('favicon.svg exists in public directory', () => {
    expect(existsSync(resolve(publicDir, 'favicon.svg'))).toBe(true);
  });

  it('favicon.svg contains valid SVG content', () => {
    const content = readFileSync(resolve(publicDir, 'favicon.svg'), 'utf-8');
    expect(content).toContain('<svg');
    expect(content).toContain('</svg>');
  });
});

describe('SEO — netlify.toml', () => {
  it('netlify.toml exists at project root', () => {
    expect(existsSync(resolve(rootDir, 'netlify.toml'))).toBe(true);
  });

  it('netlify.toml defines build command', () => {
    const content = readFileSync(resolve(rootDir, 'netlify.toml'), 'utf-8');
    expect(content).toContain('npm run build');
  });

  it('netlify.toml defines publish directory as dist', () => {
    const content = readFileSync(resolve(rootDir, 'netlify.toml'), 'utf-8');
    expect(content).toContain('publish = "dist"');
  });

  it('netlify.toml includes security headers', () => {
    const content = readFileSync(resolve(rootDir, 'netlify.toml'), 'utf-8');
    expect(content).toContain('X-Frame-Options');
    expect(content).toContain('X-Content-Type-Options');
  });
});

describe('SEO — astro.config.mjs', () => {
  it('astro.config.mjs exists at project root', () => {
    expect(existsSync(resolve(rootDir, 'astro.config.mjs'))).toBe(true);
  });

  it('astro.config.mjs includes sitemap integration', () => {
    const content = readFileSync(resolve(rootDir, 'astro.config.mjs'), 'utf-8');
    expect(content).toContain('sitemap');
  });

  it('astro.config.mjs defines site URL', () => {
    const content = readFileSync(resolve(rootDir, 'astro.config.mjs'), 'utf-8');
    expect(content).toContain('site:');
  });

  it('astro.config.mjs includes both locales in sitemap i18n', () => {
    const content = readFileSync(resolve(rootDir, 'astro.config.mjs'), 'utf-8');
    expect(content).toContain('es');
    expect(content).toContain('en');
  });
});

describe('SEO — Layout metatags (source check)', () => {
  const layoutPath = resolve(rootDir, 'src/layouts/Layout.astro');

  it('Layout.astro exists', () => {
    expect(existsSync(layoutPath)).toBe(true);
  });

  it('Layout.astro includes Open Graph metatags', () => {
    const content = readFileSync(layoutPath, 'utf-8');
    expect(content).toContain('og:title');
    expect(content).toContain('og:description');
    expect(content).toContain('og:image');
    expect(content).toContain('og:url');
  });

  it('Layout.astro includes Twitter Card metatags', () => {
    const content = readFileSync(layoutPath, 'utf-8');
    expect(content).toContain('twitter:card');
    expect(content).toContain('twitter:title');
  });

  it('Layout.astro includes canonical URL', () => {
    const content = readFileSync(layoutPath, 'utf-8');
    expect(content).toContain('canonical');
  });

  it('Layout.astro includes robots meta', () => {
    const content = readFileSync(layoutPath, 'utf-8');
    expect(content).toContain('robots');
  });

  it('Layout.astro includes sitemap link', () => {
    const content = readFileSync(layoutPath, 'utf-8');
    expect(content).toContain('sitemap');
  });

  it('Layout.astro sets lang attribute dynamically', () => {
    const content = readFileSync(layoutPath, 'utf-8');
    expect(content).toContain('lang={lang}');
  });
});
