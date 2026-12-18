import { describe, expect, test } from 'bun:test';
import { projects } from '../../src/lib/projects';
import { existsSync } from 'node:fs';

describe('projects data', () => {
  test('every project ships an existing screenshot', () => {
    for (const p of projects) {
      expect(existsSync(`public/images/projects/${p.image}`)).toBeTrue();
    }
  });

  test('projects have unique titles and valid links', () => {
    const titles = new Set(projects.map((p) => p.title));
    expect(titles.size).toBe(projects.length);
    for (const p of projects) {
      expect(p.link).toMatch(/^https?:\/\//);
      expect(p.desc.length).toBeGreaterThan(3);
      expect(p.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });
});
