// tests/i18n.test.ts — Unit tests for i18n utility
// SCRUM-2, SCRUM-3, SCRUM-4, SCRUM-5, SCRUM-6, SCRUM-7, SCRUM-8

import { describe, it, expect } from 'vitest';
import { getLang, useTranslations } from '../i18n/utils';

// ─── getLang ─────────────────────────────────────────────────────────────────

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

// ─── Hero ─────────────────────────────────────────────────────────────────────

describe('useTranslations - Hero - Spanish', () => {
  const t = useTranslations('es');
  it('loads hero tagline in Spanish', () => { expect(t.hero.tagline).toBeTruthy(); });
  it('loads hero CTA in Spanish', () => { expect(t.hero.cta).toBe('Contáctanos'); });
});

describe('useTranslations - Hero - English', () => {
  const t = useTranslations('en');
  it('loads hero tagline in English', () => { expect(t.hero.tagline).toBeTruthy(); });
  it('loads hero CTA in English', () => { expect(t.hero.cta).toBe('Contact us'); });
});

// ─── Nav ──────────────────────────────────────────────────────────────────────

describe('useTranslations - Nav - Spanish', () => {
  const t = useTranslations('es');
  it('loads all nav links in Spanish', () => {
    expect(t.nav.about).toBeTruthy();
    expect(t.nav.services).toBeTruthy();
    expect(t.nav.contact).toBeTruthy();
  });
});

describe('useTranslations - Nav - English', () => {
  const t = useTranslations('en');
  it('loads all nav links in English', () => {
    expect(t.nav.about).toBeTruthy();
    expect(t.nav.services).toBeTruthy();
    expect(t.nav.contact).toBeTruthy();
  });
});

// ─── About — SCRUM-4 ──────────────────────────────────────────────────────────

describe('useTranslations - About - Spanish', () => {
  const t = useTranslations('es');
  it('loads mission', () => { expect(t.about.mission).toBeTruthy(); });
  it('loads vision', () => { expect(t.about.vision).toBeTruthy(); });
  it('loads values array with at least one item', () => { expect(t.about.values.length).toBeGreaterThan(0); });
  it('loads all three values', () => {
    expect(t.about.values).toContain('Calidad');
    expect(t.about.values).toContain('Ética');
    expect(t.about.values).toContain('Profesionalidad');
  });
  it('loads team with at least one member', () => { expect(t.about.team.length).toBeGreaterThan(0); });
  it('team member has name, role and bio', () => {
    expect(t.about.team[0].name).toBeTruthy();
    expect(t.about.team[0].role).toBeTruthy();
    expect(t.about.team[0].bio).toBeTruthy();
  });
  it('team member name is correct', () => { expect(t.about.team[0].name).toBe('Ing. Carlos Achá'); });
});

describe('useTranslations - About - English', () => {
  const t = useTranslations('en');
  it('loads mission', () => { expect(t.about.mission).toBeTruthy(); });
  it('loads vision', () => { expect(t.about.vision).toBeTruthy(); });
  it('loads values array with at least one item', () => { expect(t.about.values.length).toBeGreaterThan(0); });
  it('loads all three values', () => {
    expect(t.about.values).toContain('Quality');
    expect(t.about.values).toContain('Ethics');
    expect(t.about.values).toContain('Professionalism');
  });
  it('team member has name, role and bio', () => {
    expect(t.about.team[0].name).toBeTruthy();
    expect(t.about.team[0].role).toBeTruthy();
    expect(t.about.team[0].bio).toBeTruthy();
  });
  it('team member role is translated', () => { expect(t.about.team[0].role).toBe('Water Resources Specialist'); });
});

// ─── Services — SCRUM-5 ───────────────────────────────────────────────────────

describe('useTranslations - Services - Spanish', () => {
  const t = useTranslations('es');
  it('loads services title', () => { expect(t.services.title).toBe('Servicios'); });
  it('loads at least 2 service items', () => { expect(t.services.items.length).toBeGreaterThanOrEqual(2); });
  it('each item has name and description', () => {
    t.services.items.forEach((item) => {
      expect(item.name).toBeTruthy();
      expect(item.description).toBeTruthy();
    });
  });
  it('first service is Estudios Hídricos', () => { expect(t.services.items[0].name).toBe('Estudios Hídricos'); });
  it('second service is Diseño de Obras Hidráulicas', () => { expect(t.services.items[1].name).toBe('Diseño de Obras Hidráulicas'); });
});

describe('useTranslations - Services - English', () => {
  const t = useTranslations('en');
  it('loads services title', () => { expect(t.services.title).toBe('Services'); });
  it('loads at least 2 service items', () => { expect(t.services.items.length).toBeGreaterThanOrEqual(2); });
  it('each item has name and description', () => {
    t.services.items.forEach((item) => {
      expect(item.name).toBeTruthy();
      expect(item.description).toBeTruthy();
    });
  });
  it('first service is Water Resources Studies', () => { expect(t.services.items[0].name).toBe('Water Resources Studies'); });
  it('second service is Hydraulic Works Design', () => { expect(t.services.items[1].name).toBe('Hydraulic Works Design'); });
});

// ─── Contact — SCRUM-6, SCRUM-7, SCRUM-8 ─────────────────────────────────────

describe('useTranslations - Contact - Spanish', () => {
  const t = useTranslations('es');

  it('loads contact title', () => { expect(t.contact.title).toBe('Contacto'); });
  it('loads contact subtitle', () => { expect(t.contact.subtitle).toBeTruthy(); });

  // SCRUM-6 — Form labels
  it('loads name label', () => { expect(t.contact.name).toBeTruthy(); });
  it('loads email label', () => { expect(t.contact.email).toBeTruthy(); });
  it('loads message label', () => { expect(t.contact.message).toBeTruthy(); });
  it('loads submit label', () => { expect(t.contact.submit).toBeTruthy(); });
  it('loads success message', () => { expect(t.contact.success).toBeTruthy(); });
  it('loads required error message', () => { expect(t.contact.error_required).toBeTruthy(); });
  it('loads email format error message', () => { expect(t.contact.error_email).toBeTruthy(); });

  // SCRUM-7 — WhatsApp
  it('loads whatsapp label', () => { expect(t.contact.whatsapp).toBeTruthy(); });

  // SCRUM-8 — Visible email
  it('loads email value', () => { expect(t.contact.email_value).toBe('raul.claros.rollano@gmail.com'); });
  it('email value is a valid email format', () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    expect(emailRegex.test(t.contact.email_value)).toBe(true);
  });
});

describe('useTranslations - Contact - English', () => {
  const t = useTranslations('en');

  it('loads contact title', () => { expect(t.contact.title).toBe('Contact'); });
  it('loads contact subtitle', () => { expect(t.contact.subtitle).toBeTruthy(); });

  // SCRUM-6 — Form labels
  it('loads name label', () => { expect(t.contact.name).toBeTruthy(); });
  it('loads email label', () => { expect(t.contact.email).toBeTruthy(); });
  it('loads message label', () => { expect(t.contact.message).toBeTruthy(); });
  it('loads submit label', () => { expect(t.contact.submit).toBeTruthy(); });
  it('loads success message', () => { expect(t.contact.success).toBeTruthy(); });
  it('loads required error message', () => { expect(t.contact.error_required).toBeTruthy(); });
  it('loads email format error message', () => { expect(t.contact.error_email).toBeTruthy(); });

  // SCRUM-7 — WhatsApp
  it('loads whatsapp label', () => { expect(t.contact.whatsapp).toBeTruthy(); });

  // SCRUM-8 — Visible email
  it('loads email value', () => { expect(t.contact.email_value).toBe('raul.claros.rollano@gmail.com'); });
  it('email value is a valid email format', () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    expect(emailRegex.test(t.contact.email_value)).toBe(true);
  });
});

// ─── Language independence ────────────────────────────────────────────────────

describe('useTranslations - language independence', () => {
  const es = useTranslations('es');
  const en = useTranslations('en');

  it('hero taglines differ', () => { expect(es.hero.tagline).not.toBe(en.hero.tagline); });
  it('hero CTAs differ', () => { expect(es.hero.cta).not.toBe(en.hero.cta); });
  it('missions differ', () => { expect(es.about.mission).not.toBe(en.about.mission); });
  it('values differ', () => { expect(es.about.values[0]).not.toBe(en.about.values[0]); });
  it('team roles differ', () => { expect(es.about.team[0].role).not.toBe(en.about.team[0].role); });
  it('service names differ', () => { expect(es.services.items[0].name).not.toBe(en.services.items[0].name); });
  it('service descriptions differ', () => { expect(es.services.items[0].description).not.toBe(en.services.items[0].description); });
  it('contact titles differ', () => { expect(es.contact.title).not.toBe(en.contact.title); });
  it('contact subtitles differ', () => { expect(es.contact.subtitle).not.toBe(en.contact.subtitle); });
  it('whatsapp labels differ', () => { expect(es.contact.whatsapp).not.toBe(en.contact.whatsapp); });
  it('email value is the same in both languages', () => {
    // Email address should be identical regardless of language
    expect(es.contact.email_value).toBe(en.contact.email_value);
  });
});
