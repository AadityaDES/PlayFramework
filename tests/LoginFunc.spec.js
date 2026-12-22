const { test, expect } = require('@playwright/test');
import LoginPage from '../pages/loginpage';
test('Login Functionality Test', async ({ page }) => {
  // Navigate to the login page
  await page.goto('https://www.saucedemo.com/');

  // Fill in the username and password fields
  await page.locator("#user-name").fill("standard_user");
  await page.locator("#password").fill("secret_sauce");

  // Click the login button
  await page.click('#login-button');

  // Assert that the user is redirected to the dashboard
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

});

test.only('Login Functionality with POM', async ({ page }) => {
  
 const loginPage = new LoginPage(page);
await loginPage.open();
await loginPage.login('standard_user', 'secret_sauce');
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')

});

test('Login Functionality with POM1 ' ,async ({ page }) => {
  
  const LoginPage =new LoginPage(page)
  await LoginPage.open();
  await LoginPage.login('standard_user','secret_sauce')
  await expect(page.locator('.title')).toHaveText("Products")

});
