import {defineConfig} from '@playwright/test';

export default defineConfig({
  testDir: './tests/cross-browser',
  forbidOnly: true,
  timeout: 30_000,
  projects: [
    {name: 'firefox', use: {browserName: 'firefox'}},
    {name: 'webkit', use: {browserName: 'webkit'}},
  ],
});
