import { test, expect } from '@playwright/test';

test('smoke', async ({ page }) => {
  // Get credentials from environment variables and ensure they are defined
  const username = process.env.E2E_EMAIL;
  const password = process.env.E2E_PASSWORD;
  if (!username) throw new Error('E2E_EMAIL environment variable is not set');
  if (!password) throw new Error('E2E_PASSWORD environment variable is not set');

  // Navigate to the homepage
  await page.goto('https://sudokn.com');

  // Focus the email textbox
  await page.getByRole('textbox', { name: 'm@example.com' }).click();
  await Promise.resolve(setTimeout(() => {}, 5000)); // Wait for UI to be ready

  // Fill in the email address
  await page.getByRole('textbox', { name: 'm@example.com' }).fill(username);
  await Promise.resolve(setTimeout(() => {}, 5000)); // Wait for UI to be ready

  // Move focus to the next field
  await page.getByRole('textbox', { name: 'm@example.com' }).press('Tab');
  await Promise.resolve(setTimeout(() => {}, 5000)); // Wait for UI to be ready

  // Move focus past the 'Forgot your password?' button
  await page.getByRole('button', { name: 'Forgot your password?' }).press('Tab');
  await Promise.resolve(setTimeout(() => {}, 5000)); // Wait for UI to be ready

  // Fill in the password
  await page.getByRole('textbox', { name: '••••••••' }).fill(password);
  await Promise.resolve(setTimeout(() => {}, 5000)); // Wait for UI to be ready

  // Click the Login button
  await page.getByRole('button', { name: 'Login' }).click();

  // Click the password textbox again (possibly to trigger UI update)
  await page.getByRole('textbox', { name: '••••••••' }).click();
  await Promise.resolve(setTimeout(() => {}, 50000)); // Wait for login to complete

   // Optionally, navigate to the search page after login
   await page.goto('https://sudokn.com/app/search');
});
