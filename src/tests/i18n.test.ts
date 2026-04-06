// tests/i18n.test.ts — Unit tests for i18n utility (SCRUM-2, SCRUM-3)
// Verifies that language detection and translation loading work correctly

import { describe, it, expect } from 'vitest';
import { getLang, useTranslations } from '../i18n/utils';

describe('getLang', () => {
  it('returns "en" when URL path starts with /en', () => {
    const url = new URL('http://localhost:4321/en');
    expect(getLang(url)).toBe('en');
  });

  it('returns "en" for deep English paths', () => {
    const url = new URL('http://localhost:4321/en/services');
    expect(getLang(url)).toBe('en');
  });

  it('returns "es" for root path', () => {
    const url = new URL('http://localhost:4321/');
    expect(getLang(url)).toBe('es');
  });

  it('returns "es" for non-English paths', () => {
    const url = new URL('http://localhost:4321/contacto');
    expect(getLang(url)).toBe('es');
  });
});

describe('useTranslations - Spanish', () => {
  const t = useTranslations('es');

  it('loads hero tagline in Spanish', () => {
    expect(t.hero.tagline).toBeTruthy();
    expect(typeof t.hero.tagline).toBe('string');
  });

  it('loads hero CTA in Spanish', () => {
    expect(t.hero.cta).toBe('Contáctanos');
  });

  it('loads nav links in Spanish', () => {
    expect(t.nav.about).toBeTruthy();
    expect(t.nav.services).toBeTruthy();
    expect(t.nav.contact).toBeTruthy();
  });

  it('loads contact form labels in Spanish', () => {
    expect(t.contact.name).toBeTruthy();
    expect(t.contact.email).toBeTruthy();
    expect(t.contact.message).toBeTruthy();
    expect(t.contact.submit).toBeTruthy();
  });
});

describe('useTranslations - English', () => {
  const t = useTranslations('en');

  it('loads hero tagline in English', () => {
    expect(t.hero.tagline).toBeTruthy();
    expect(typeof t.hero.tagline).toBe('string');
  });

  it('loads hero CTA in English', () => {
    expect(t.hero.cta).toBe('Contact us');
  });

  it('loads nav links in English', () => {
    expect(t.nav.about).toBeTruthy();
    expect(t.nav.services).toBeTruthy();
    expect(t.nav.contact).toBeTruthy();
  });

  it('loads contact form labels in English', () => {
    expect(t.contact.name).toBeTruthy();
    expect(t.contact.email).toBeTruthy();
    expect(t.contact.message).toBeTruthy();
    expect(t.contact.submit).toBeTruthy();
  });
});

describe('useTranslations - language independence', () => {
  it('Spanish and English taglines are different', () => {
    const es = useTranslations('es');
    const en = useTranslations('en');
    expect(es.hero.tagline).not.toBe(en.hero.tagline);
  });

  it('Spanish and English CTAs are different', () => {
    const es = useTranslations('es');
    const en = useTranslations('en');
    expect(es.hero.cta).not.toBe(en.hero.cta);
  });
});
