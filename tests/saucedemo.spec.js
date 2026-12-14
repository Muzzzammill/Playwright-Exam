const { test, expect } = require('@playwright/test');
test('SauceDemo Login Test', async ({ page }) => {

    
    await page.goto('https://www.saucedemo.com/');

   
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.locator('#login-button').click();

    
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

    await expect(page).toHaveTitle('Swag Labs');

    await page.screenshot({ path: 'screenshot/SauceDemo.png',fullPage: true});
    console.log('Screenshot Captured Successfully');
});