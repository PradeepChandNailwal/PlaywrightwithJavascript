import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('file:///C:/Users/thaku/Desktop/WebSite/UserRegistration.html');
    await page.locator('#fname').fill('Pradeep');
});