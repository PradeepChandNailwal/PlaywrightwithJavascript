// @ts-check
import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('file:///C:/Users/thaku/Desktop/WebSite/UserRegistration.html');
  await page.locator('#fname').fill('Ram');
  await page.locator('#mname').fill('Gopal');
  await page.locator('#lname').fill('Nailwal');
  await page.locator('#age').fill('16');
  await page.locator('#marital').selectOption('2');
  await expect(page.locator('#fname')).toBeVisible();
  await expect(page.locator('#studentList')).toContainText('Pradeep');
  await expect(page.locator('#mname')).toHaveValue('Gopal');
  await page.locator('#jmeter').check();
});

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
