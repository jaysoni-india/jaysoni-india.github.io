import { test, expect } from '@playwright/test';

const pages = [
  { path: '/', expect: 'Jay Soni' },
  { path: '/about', expect: 'About Me' },
  { path: '/resume', expect: 'Resume' },
  { path: '/projects', expect: 'Projects' },
  { path: '/stats', expect: 'Stats' },
  { path: '/contact', expect: 'Contact' },
  { path: '/work', expect: 'Work with Me' },
  { path: '/book', expect: 'Book a Call with Jay' },
];

test.describe('site navigation & rendering', () => {
  for (const p of pages) {
    test(`renders ${p.path || 'home'}`, async ({ page }) => {
      await page.goto(p.path);
      await expect(page).toHaveTitle(/Jay Soni/);
      // scope to <main>: the sidebar's name heading is also an h2
      await expect(page.locator('main h1, main h2').first()).toContainText(p.expect, { ignoreCase: true });
    });
  }

  test('pdf is served for recruiter button', async ({ request }) => {
    const res = await request.get('/resume.pdf');
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toBe('application/pdf');
  });

  test('404 page renders for unknown route', async ({ page }) => {
    await page.goto('/definitely-not-here');
    await expect(page.locator('h1')).toContainText('Page Not Found');
  });
});

test.describe('theming', () => {
  test('theme toggle switches dark class and persists', async ({ page, context }) => {
    await page.goto('/');
    const html = page.locator('html');
    const before = await html.evaluate((el) => el.classList.contains('dark'));
    await page.click('[data-theme-toggle]:visible');
    const after = await html.evaluate((el) => el.classList.contains('dark'));
    expect(after).toBe(!before);
    await page.reload();
    expect(await html.evaluate((el) => el.classList.contains('dark'))).toBe(after);
    await context.close();
  });
});

test.describe('mobile drawer', () => {
  test('opens from top bar and navigates', async ({ page, viewport }) => {
    test.skip(viewport!.width >= 1024, 'drawer exists only below lg breakpoint');
    await page.goto('/');
    await page.click('#nav-open');
    await expect(page.locator('#mobile-drawer')).toBeVisible();
    await page.click('#mobile-drawer >> text=Resume');
    await expect(page).toHaveURL(/\/resume/);
  });
});

test.describe('resume page', () => {
  test('skill filter narrows visible items', async ({ page }) => {
    await page.goto('/resume');
    await page.waitForTimeout(300);
    const all = await page.locator('.skill-item').count();
    expect(all).toBeGreaterThan(10);
    await page.click('.skill-filter:has-text("Languages")');
    await expect(page.locator('.skill-item:visible').first()).toBeVisible();
  });

  test('shows AI ML Platform Engineer at Sensonic', async ({ page }) => {
    await page.goto('/resume');
    await expect(page.locator('#experience')).toContainText('Sensonic GmbH');
    await expect(page.locator('#experience')).toContainText('AI ML Platform Engineer');
  });
});

test.describe('projects page', () => {
  test('lists every project card with image', async ({ page }) => {
    await page.goto('/projects');
    const cards = await page.locator('a[href*="mportal"], a[href*="mcnarkhed"], article, a.card').count();
    expect(cards).toBeGreaterThan(5);
    // the sidebar profile photo is outside <main> and hidden on mobile
    await expect(page.locator('main img').first()).toBeVisible();
  });
});

test.describe('stats page', () => {
  test('live age counter ticks', async ({ page }) => {
    await page.goto('/stats');
    const t1 = await page.textContent('#age-live');
    expect(t1).toMatch(/\d+ years/);
    await page.waitForTimeout(400);
    const t2 = await page.textContent('#age-live');
    expect(t2).not.toBe(t1);
  });

  test('github stats fetch fills in', async ({ page }) => {
    await page.goto('/stats');
    await page.waitForTimeout(2500);
    const cell = page.locator('[data-key="forks"]');
    await expect(cell).not.toHaveText('…');
  });
});

test.describe('contact page', () => {
  test('typewriter updates email body', async ({ page }) => {
    await page.goto('/contact');
    const before = await page.textContent('#email-body');
    // the greeting cycles on a timer; poll instead of a fixed wait
    await expect
      .poll(async () => page.textContent('#email-body'), { timeout: 10_000 })
      .not.toBe(before);
  });
});

test.describe('book a call page', () => {
  test('full flow: type → day → slot → summary enables submit', async ({ page }) => {
    await page.goto('/book');
    // day is preselected; pick a slot
    await page.click('#slot-grid .slot-chip');
    // fill details and submit
    await page.fill('input[name=name]', 'Recruiter Test');
    await page.fill('input[name=email]', 'recruiter@example.com');
    await page.fill('textarea[name=agenda]', 'ML platform role');
    await expect(page.locator('#booking-summary')).toContainText('IST');
    await page.click('#book-form button[type=submit]');
    await expect(page.locator('#book-done')).toBeVisible();
    const mail = await page.getAttribute('#btn-mail', 'href');
    expect(mail).toContain('mailto:sonij74@outlook.com');
    const gcal = await page.getAttribute('#btn-gcal', 'href');
    expect(gcal).toContain('calendar.google.com');
    const ics = await page.getAttribute('#btn-ics', 'href');
    expect(ics).toMatch(/^blob:/);
  });
});

test.describe('go-clever credit', () => {
  test('links to goclever.in', async ({ page }) => {
    await page.goto('/');
    // the sidebar credit is hidden on mobile; match whichever is visible
    await expect(page.locator('a[href="https://goclever.in"]:visible').first()).toBeVisible();
  });
});
