import { defineConfig } from '@playwright/test';

const origin = 'http://127.0.0.1:4193';

export default defineConfig({
  testDir: './smoke',
  use: { baseURL: origin, browserName: 'chromium' },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1280, height: 800 } } },
    { name: 'mobile', use: { viewport: { width: 390, height: 844 } } },
  ],
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4193 --strictPort',
    url: origin,
  },
});
