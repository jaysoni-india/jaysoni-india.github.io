import { describe, expect, test } from 'bun:test';
import { jobs, education, skills, skillCategories, courses } from '../../src/lib/resumeData';

describe('resume data integrity', () => {
  test('every job has required fields', () => {
    for (const job of jobs) {
      expect(job.name.length).toBeGreaterThan(0);
      expect(job.position.length).toBeGreaterThan(0);
      expect(job.url === '' || /^https?:\/\//.test(job.url)).toBeTrue();
      expect(job.startDate.length).toBeGreaterThan(0);
      expect(Array.isArray(job.highlights)).toBeTrue();
      expect(job.highlights.length).toBeGreaterThan(0);
    }
  });

  test('every skill maps to a known category with competency 1-5', () => {
    const names = new Set(skillCategories.map((c) => c.name));
    expect(names.has('Languages')).toBeTrue();
    for (const s of skills) {
      expect(s.competency).toBeGreaterThanOrEqual(1);
      expect(s.competency).toBeLessThanOrEqual(5);
      for (const c of s.category) expect(names.has(c)).toBeTrue();
    }
  });

  test('education entries are unique and well-formed', () => {
    const years = education.map((e) => e.year);
    expect(new Set(years).size).toBe(years.length);
    for (const e of education) {
      expect(e.degree.length).toBeGreaterThan(0);
      expect(e.institute.length).toBeGreaterThan(0);
      expect(e.link).toMatch(/^https?:\/\//);
      expect(e.grade.length).toBeGreaterThan(0);
    }
    expect(years).toContain('2019');
    expect(years).toContain('2024');
  });

  test('courses carry valid durations', () => {
    for (const c of courses) {
      expect(c.total_duration_in_hrs).toBeGreaterThan(0);
      expect(c.hrs_per_day).toBeGreaterThan(0);
    }
  });
});
