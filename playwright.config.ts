import { defineConfig, devices } from '@playwright/test';

// CI/CD: run `bun run e2e:install` first (downloads chromium + system deps).
// Locally you can skip the download and reuse system Chrome with:
//   PLAYWRIGHT_CHANNEL=chrome bun run test:e2e
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  timeout: 30_000,
  reporter: process.env.CI ? 'list' : 'list',
  use: {
    baseURL: 'http://localhost:4321',
    channel: (process.env.PLAYWRIGHT_CHANNEL || undefined) as
      | 'chrome'
      | 'msedge'
      | undefined,
    viewport: { width: 1280, height: 800 },
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop-chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile-chromium', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: 'bun run build && bun run preview --port 4321',
    url: 'http://localhost:4321',
    reuseExistingServer: true,
    timeout: 120_000,
  },
});
