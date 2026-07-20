import { defineConfig, devices, type ReporterDescription } from '@playwright/test';

import { env } from './src/config/env';

const isCi = Boolean(process.env.CI);
const outputDir = process.env.PLAYWRIGHT_OUTPUT_DIR ?? 'test-results';
const htmlReportDir = process.env.PLAYWRIGHT_HTML_REPORT ?? 'playwright-report';
const junitOutput = process.env.PLAYWRIGHT_JUNIT_OUTPUT ?? `${outputDir}/junit.xml`;

const reporter: ReporterDescription[] = [
  ['list'],
  ['html', { open: 'never', outputFolder: htmlReportDir }],
  ...(isCi ? ([['junit', { outputFile: junitOutput }]] satisfies ReporterDescription[]) : []),
];

export default defineConfig({
  testDir: './tests',
  outputDir,
  fullyParallel: true,
  forbidOnly: isCi,
  retries: isCi ? 2 : 0,
  workers: isCi ? 1 : undefined,
  timeout: 30_000,
  expect: {
    timeout: 5_000,
  },
  reporter,
  use: {
    baseURL: env.baseUrl,
    ignoreHTTPSErrors: env.ignoreHttpsErrors,
    actionTimeout: 10_000,
    navigationTimeout: 20_000,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],
});
