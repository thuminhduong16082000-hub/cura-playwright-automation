import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { HistoryPage } from '../pages/HistoryPage.js';

test.describe('Authentication Flow', () => {
  test('TC01 - Make login successfully with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('John Doe', 'ThisIsNotAPassword');

    await expect(page).toHaveURL(/#appointment/);
  });

  test('TC02 - Make login fail with invalid password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('John Doe', 'WrongPassword');

    await expect(loginPage.errorMessage).toContainText('Login failed');
  });

test('TC03 - Make login fail with null password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('John Doe','');

    await expect(loginPage.errorMessage).toContainText('Login failed');
  });

  test('TC04 - Make login fail with null username', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('','ThisIsNotAPassword');

    await expect(loginPage.errorMessage).toContainText('Login failed');
  });

test('TC05 - Make login but no fill information', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('','');

    await expect(loginPage.errorMessage).toContainText('Login failed');
  });

test('TC06 - Make login fail with incorrect username', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('John', 'ThisIsNotAPassword');

    await expect(loginPage.errorMessage).toContainText('Login failed');
  });



//  test('TC03 - Make logout successfully and cannot access appointment form', async ({ page }) => {
//     const loginPage = new LoginPage(page);
//     const historyPage = new HistoryPage(page);

//     await loginPage.goto();
//     await loginPage.login('John Doe', 'ThisIsNotAPassword');
//     await historyPage.logout();

//     await page.goto('https://katalon-demo-cura.herokuapp.com/#appointment');
//     await expect(loginPage.loginBtn).toBeVisible();
//   });
 });