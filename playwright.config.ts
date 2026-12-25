import { defineConfig, devices } from '@playwright/test';

const PORT = 3290;
const baseURL = `http://localhost:${PORT}`;

/** Needs `pnpm build` first. */
export default defineConfig({
  testDir: './e2e',
  timeout: 60_000,
  expect: { timeout: 10_000 },
  forbidOnly: Boolean(process.env.CI),
  reporter: 'list',
  use: { baseURL, channel: 'chrome', trace: 'retain-on-failure', screenshot: 'only-on-failure' },
  projects: [
    { name: 'phone', use: { ...devices['Pixel 7'], channel: 'chrome' } },
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } },
  ],
  webServer: { command: `pnpm exec next start --port ${PORT}`, url: baseURL },
});
