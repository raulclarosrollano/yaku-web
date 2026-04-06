// tests/i18n.test.ts — Unit tests for i18n utility (SCRUM-2, SCRUM-3, SCRUM-4, SCRUM-5)
// Verifies language detection, translation loading and content integrity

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

// ─── Hero translations ────────────────────────────────────────────────────────

describe('useTranslations - Hero - Spanish', () => {
  const t = useTranslations('es');

  it('loads hero tagline in Spanish', () => {
    expect(t.hero.tagline).toBeTruthy();
    expect(typeof t.hero.tagline).toBe('string');
  });

  it('loads hero CTA in Spanish', () => {
    expect(t.hero.cta).toBe('Contáctanos');
  });
});

describe('useTranslations - Hero - English', () => {
  const t = useTranslations('en');

  it('loads hero tagline in English', () => {
    expect(t.hero.tagline).toBeTruthy();
    expect(typeof t.hero.tagline).toBe('string');
  });

  it('loads hero CTA in English', () => {
    expect(t.hero.cta).toBe('Contact us');
  });
});

// ─── Nav translations ─────────────────────────────────────────────────────────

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

// ─── About translations — SCRUM-4 ────────────────────────────────────────────

describe('useTranslations - About - Spanish', () => {
  const t = useTranslations('es');

  it('loads mission in Spanish', () => {
    expect(t.about.mission).toBeTruthy();
    expect(typeof t.about.mission).toBe('string');
  });

  it('loads vision in Spanish', () => {
    expect(t.about.vision).toBeTruthy();
    expect(typeof t.about.vision).toBe('string');
  });

  it('loads values array in Spanish with at least one item', () => {
    expect(Array.isArray(t.about.values)).toBe(true);
    expect(t.about.values.length).toBeGreaterThan(0);
  });

  it('loads all three values in Spanish', () => {
    expect(t.about.values).toContain('Calidad');
    expect(t.about.values).toContain('Ética');
    expect(t.about.values).toContain('Profesionalidad');
  });

  it('loads team array with at least one member', () => {
    expect(Array.isArray(t.about.team)).toBe(true);
    expect(t.about.team.length).toBeGreaterThan(0);
  });

  it('loads team member with name, role and bio in Spanish', () => {
    const member = t.about.team[0];
    expect(member.name).toBeTruthy();
    expect(member.role).toBeTruthy();
    expect(member.bio).toBeTruthy();
  });

  it('loads correct team member name', () => {
    expect(t.about.team[0].name).toBe('Ing. Carlos Achá');
  });
});

describe('useTranslations - About - English', () => {
  const t = useTranslations('en');

  it('loads mission in English', () => {
    expect(t.about.mission).toBeTruthy();
    expect(typeof t.about.mission).toBe('string');
  });

  it('loads vision in English', () => {
    expect(t.about.vision).toBeTruthy();
    expect(typeof t.about.vision).toBe('string');
  });

  it('loads values array in English with at least one item', () => {
    expect(Array.isArray(t.about.values)).toBe(true);
    expect(t.about.values.length).toBeGreaterThan(0);
  });

  it('loads all three values in English', () => {
    expect(t.about.values).toContain('Quality');
    expect(t.about.values).toContain('Ethics');
    expect(t.about.values).toContain('Professionalism');
  });

  it('loads team member with name, role and bio in English', () => {
    const member = t.about.team[0];
    expect(member.name).toBeTruthy();
    expect(member.role).toBeTruthy();
    expect(member.bio).toBeTruthy();
  });

  it('team member role is translated to English', () => {
    expect(t.about.team[0].role).toBe('Water Resources Specialist');
  });
});

// ─── Services translations — SCRUM-5 ─────────────────────────────────────────

describe('useTranslations - Services - Spanish', () => {
  const t = useTranslations('es');

  it('loads services title in Spanish', () => {
    expect(t.services.title).toBe('Servicios');
  });

  it('loads services items array with at least 2 items', () => {
    expect(Array.isArray(t.services.items)).toBe(true);
    expect(t.services.items.length).toBeGreaterThanOrEqual(2);
  });

  it('each service item has name and description in Spanish', () => {
    t.services.items.forEach((item) => {
      expect(item.name).toBeTruthy();
      expect(item.description).toBeTruthy();
    });
  });

  it('loads Estudios Hídricos as first service', () => {
    expect(t.services.items[0].name).toBe('Estudios Hídricos');
  });

  it('loads Diseño de Obras Hidráulicas as second service', () => {
    expect(t.services.items[1].name).toBe('Diseño de Obras Hidráulicas');
  });
});

describe('useTranslations - Services - English', () => {
  const t = useTranslations('en');

  it('loads services title in English', () => {
    expect(t.services.title).toBe('Services');
  });

  it('loads services items array with at least 2 items', () => {
    expect(Array.isArray(t.services.items)).toBe(true);
    expect(t.services.items.length).toBeGreaterThanOrEqual(2);
  });

  it('each service item has name and description in English', () => {
    t.services.items.forEach((item) => {
      expect(item.name).toBeTruthy();
      expect(item.description).toBeTruthy();
    });
  });

  it('loads Water Resources Studies as first service', () => {
    expect(t.services.items[0].name).toBe('Water Resources Studies');
  });

  it('loads Hydraulic Works Design as second service', () => {
    expect(t.services.items[1].name).toBe('Hydraulic Works Design');
  });
});

// ─── Language independence ────────────────────────────────────────────────────

describe('useTranslations - language independence', () => {
  const es = useTranslations('es');
  const en = useTranslations('en');

  it('Spanish and English taglines are different', () => {
    expect(es.hero.tagline).not.toBe(en.hero.tagline);
  });

  it('Spanish and English CTAs are different', () => {
    expect(es.hero.cta).not.toBe(en.hero.cta);
  });

  it('Spanish and English missions are different', () => {
    expect(es.about.mission).not.toBe(en.about.mission);
  });

  it('Spanish and English values are different', () => {
    expect(es.about.values[0]).not.toBe(en.about.values[0]);
  });

  it('Spanish and English team member roles are different', () => {
    expect(es.about.team[0].role).not.toBe(en.about.team[0].role);
  });

  it('Spanish and English service names are different', () => {
    expect(es.services.items[0].name).not.toBe(en.services.items[0].name);
  });

  it('Spanish and English service descriptions are different', () => {
    expect(es.services.items[0].description).not.toBe(en.services.items[0].description);
  });
});

// ─── Contact translations ─────────────────────────────────────────────────────

describe('useTranslations - Contact - Spanish', () => {
  const t = useTranslations('es');

  it('loads all contact form labels in Spanish', () => {
    expect(t.contact.name).toBeTruthy();
    expect(t.contact.email).toBeTruthy();
    expect(t.contact.message).toBeTruthy();
    expect(t.contact.submit).toBeTruthy();
  });
});

describe('useTranslations - Contact - English', () => {
  const t = useTranslations('en');

  it('loads all contact form labels in English', () => {
    expect(t.contact.name).toBeTruthy();
    expect(t.contact.email).toBeTruthy();
    expect(t.contact.message).toBeTruthy();
    expect(t.contact.submit).toBeTruthy();
  });
});
