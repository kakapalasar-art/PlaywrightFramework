import { test, expect } from '@playwright/test';

test('@WEB Login happy path', async ({ page }) => {
  await page.goto('https://www.qaplayground.com/bank');
  await page.getByTestId('username-input').click();
  await page.getByTestId('username-input').fill('admin');
  await page.getByTestId('password-input').click();
  await page.getByTestId('password-input').fill('admin123');
  await page.getByTestId('login-button').click();
  await expect(page.getByTestId('user-info').getByText('admin')).toBeVisible();
  await expect(page.getByTestId('main-navbar').getByText('SecureBank')).toBeVisible();
  await expect(page.getByTestId('logout-button')).toBeVisible();
});

test('@WEB Login negative path', async ({ page }) => {
  await page.goto('https://www.qaplayground.com/bank');
  await page.getByTestId('username-input').click();
  await page.getByTestId('username-input').fill('robot@gmail.com');
  await expect(page.getByTestId('username-input')).toBeVisible();
  await page.getByTestId('password-input').click();
  await page.getByTestId('password-input').fill('randompassword');
  await page.getByTestId('login-button').click();
  await expect(page.getByText('⚠️ Invalid username or')).toBeVisible();
  await expect(page.getByTestId('username-input')).toHaveValue('robot@gmail.com');
  await page.getByTestId('clear-button').click();
  await expect(page.getByTestId('username-input')).toBeEmpty();
});
//asdasd