import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.qaplayground.com/bank');
  await page.getByTestId('username-input').click();
  await page.getByTestId('username-input').fill('admin');
  await page.getByTestId('username-input').press('Tab');
  await page.getByTestId('password-input').fill('admin');
  await page.getByTestId('login-button').click();
  await page.getByTestId('password-input').click();
  await page.getByTestId('password-input').fill('admin123');
  await page.getByTestId('login-button').click();
  await page.getByTestId('quick-view-accounts').click();
  await expect(page.getByTestId(/account-name-link-id_.*/).first()).toContainText('Checking Account');
  await expect(page.getByTestId('account-number').first()).toContainText('1001234568');
  await page.getByTestId('reset-filters-button').click();
});