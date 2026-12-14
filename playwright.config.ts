import { defineConfig, devices } from '@playwright/test';

const WIDTHS: [number, number, boolean][] = [
  [320, 640, true],
  [375, 812, true],
  [768, 1024, false],
  [1440, 900, false],
];

const PORT = process.env.PORT ?? '4321';

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: { baseURL: `http://localhost:${PORT}` },
  projects: [
    { name: 'w320', use: { ...devices['Desktop Chrome'], viewport: { width: 320, height: 640 }, hasTouch: true } },
    { name: 'w375', use: { ...devices['Desktop Chrome'], viewport: { width: 375, height: 812 }, hasTouch: true } },
    { name: 'w768', use: { ...devices['Desktop Chrome'], viewport: { width: 768, height: 1024 } } },
    { name: 'w1440', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    // A képregényes változat (v1, /comic) saját tesztjei, ugyanazon a négy szélességen.
    ...WIDTHS.map(([w, h, touch]) => ({
      name: `comic-w${w}`,
      testDir: 'comic/tests/e2e',
      use: { ...devices['Desktop Chrome'], viewport: { width: w, height: h }, hasTouch: touch },
    })),
  ],
  webServer: {
    command: `npx astro preview --port ${PORT} --ignore-lock`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
  },
});
