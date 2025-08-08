import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

// Load .env into process.env
dotenv.config();

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL:'https://sudokn.com',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    headless: false,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});