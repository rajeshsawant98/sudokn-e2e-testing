
import { test, expect } from '@playwright/test';

test('search', async ({ page }) => {
  // Get credentials from environment variables and ensure they are defined
  const username = process.env.E2E_EMAIL;
  const password = process.env.E2E_PASSWORD;
  if (!username) throw new Error('E2E_EMAIL environment variable is not set');
  if (!password) throw new Error('E2E_PASSWORD environment variable is not set');

  await page.goto('https://sudokn.com/app/search');
  // If not logged in, redirect to login page
  if (await page.url().includes('/login')) {
    await page.getByRole('textbox', { name: 'm@example.com' }).click();
    await page.getByRole('textbox', { name: 'm@example.com' }).fill(username);
    await page.getByRole('textbox', { name: 'm@example.com' }).press('Tab');
    await page.getByRole('button', { name: 'Forgot your password?' }).press('Tab');
    await page.getByRole('textbox', { name: '••••••••' }).fill(password);
    await page.getByRole('textbox', { name: '••••••••' }).press('Enter');
    // Wait for navigation to search page
    await page.waitForURL('**/app/search');
  }
  await page.getByPlaceholder('Select States...').click();
  await page.getByRole('option', { name: 'Arizona' }).click();
  await page.getByRole('button', { name: 'Search' }).click();
  await page.getByRole('button', { name: 'Farms Laveen, Arizona' }).click();
});