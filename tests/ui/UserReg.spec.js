import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ShopPage } from '../../pages/ShopPage';
import { ProtractorPage } from '../../pages/ProtractorPage';
import { CommonLib } from '../../utils/CommonLib';

test('Login test', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  const loginPage = new LoginPage(page);
  await loginPage.getUserName().fill('rahulshettyacademy');
  await loginPage.getPassword().fill('Learning@830$3mK2');
  await loginPage.getAdminRadioButton().check();
  await expect(loginPage.getTermsCheckbox()).toBeVisible();
  await loginPage.getTermsCheckbox().check();

  await Promise.all([
    page.waitForURL('**/angularpractice/shop', { waitUntil: 'load' }),
    await loginPage.getSignInButton().click()
  ]);

  const shopPage = new ShopPage(page);
  const categoryLinks = await shopPage.getCategoryLinks();
  const categoryCount = await categoryLinks.count();
  console.log(`Number of category links: ${categoryCount}`);
  await shopPage.getCategory1Link().click();

  const protractorPage = new ProtractorPage(page);  
  const commonLib = new CommonLib(page);
  await protractorPage.getNamefield().fill(commonLib.getRandomString(5));
  await page.waitForTimeout(3000);


});