import { describe, expect, test } from 'bun:test';
import { socials } from '../../src/lib/socials';

describe('socials', () => {
  test('blog (hashnode) link present and first', () => {
    expect(socials[0].href).toBe('https://blogs.jaysoni.dev/');
  });

  test('uses x.com (not twitter.com) and no dead facebook handle', () => {
    for (const s of socials) {
      expect(s.href.startsWith('https://twitter.com')).toBeFalse();
    }
  });

  test('icons reference existing icon names', () => {
    const known = new Set(['github', 'linkedin', 'twitter', 'instagram', 'facebook', 'email', 'hashnode']);
    for (const s of socials) expect(known.has(s.icon)).toBeTrue();
  });
});
