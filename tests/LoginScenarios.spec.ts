import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Practice Test Login', () => {
  test('Successful login with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await expect(loginPage.heading).toBeVisible();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.submitButton).toBeVisible();

    await loginPage.fillUsername('student');
    await loginPage.fillPassword('Password123');
    await expect(loginPage.usernameInput).toHaveValue('student');
    await expect(loginPage.passwordInput).toHaveValue('Password123');

    await loginPage.submit();
    await expect(page).toHaveURL(/\/logged-in-successfully\//);
    await expect(loginPage.successMessage).toBeVisible();
    await expect(loginPage.logoutLink).toBeVisible();
  });

  test('Logout after successful login', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.login('student', 'Password123');
    await expect(page).toHaveURL(/\/logged-in-successfully\//);

    await loginPage.logoutLink.click();
    await expect(page).toHaveURL(/\/practice-test-login\/?$/);
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.submitButton).toBeVisible();

    await page.reload();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.usernameInput).toHaveValue('');
    await expect(loginPage.passwordInput).toHaveValue('');
  });

  test('Negative username test', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.fillUsername('incorrectUser');
    await loginPage.fillPassword('Password123');
    await expect(loginPage.usernameInput).toHaveValue('incorrectUser');
    await expect(loginPage.passwordInput).toHaveValue('Password123');

    await loginPage.submit();
    await expect(page).toHaveURL(/\/practice-test-login\/?$/);
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText('Your username is invalid!');
  });

  test('Negative password test', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.fillUsername('student');
    await loginPage.fillPassword('incorrectPassword');
    await expect(loginPage.usernameInput).toHaveValue('student');
    await expect(loginPage.passwordInput).toHaveValue('incorrectPassword');

    await loginPage.submit();
    await expect(page).toHaveURL(/\/practice-test-login\/?$/);
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText('Your password is invalid!');
  });

  test('Both credentials invalid', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.fillUsername('incorrectUser');
    await loginPage.fillPassword('incorrectPassword');
    await expect(loginPage.usernameInput).toHaveValue('incorrectUser');
    await expect(loginPage.passwordInput).toHaveValue('incorrectPassword');

    await loginPage.submit();
    await expect(page).toHaveURL(/\/practice-test-login\/?$/);
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText('Your username is invalid!');
  });

  test('Empty username and valid password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.fillUsername('');
    await loginPage.fillPassword('Password123');
    await expect(loginPage.usernameInput).toHaveValue('');
    await expect(loginPage.passwordInput).toHaveValue('Password123');

    await loginPage.submit();
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText('Your username is invalid!');
  });

  test('Valid username and empty password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.fillUsername('student');
    await loginPage.fillPassword('');
    await expect(loginPage.usernameInput).toHaveValue('student');
    await expect(loginPage.passwordInput).toHaveValue('');

    await loginPage.submit();
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText('Your password is invalid!');
  });

  test('Both fields empty', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.fillUsername('');
    await loginPage.fillPassword('');
    await expect(loginPage.usernameInput).toHaveValue('');
    await expect(loginPage.passwordInput).toHaveValue('');

    await loginPage.submit();
    await expect(page).toHaveURL(/\/practice-test-login\/?$/);
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText('Your username is invalid!');
  });

  test('Username is case-sensitive', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.fillUsername('Student');
    await loginPage.fillPassword('Password123');
    await expect(loginPage.usernameInput).toHaveValue('Student');
    await expect(loginPage.passwordInput).toHaveValue('Password123');

    await loginPage.submit();
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText('Your username is invalid!');
  });

  test('Password is case-sensitive', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.fillUsername('student');
    await loginPage.fillPassword('password123');
    await expect(loginPage.usernameInput).toHaveValue('student');
    await expect(loginPage.passwordInput).toHaveValue('password123');

    await loginPage.submit();
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText('Your password is invalid!');
  });

  test('Whitespace-only username', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.fillUsername('   ');
    await loginPage.fillPassword('Password123');
    await expect(loginPage.usernameInput).toHaveValue('   ');
    await expect(loginPage.passwordInput).toHaveValue('Password123');

    await loginPage.submit();
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText('Your username is invalid!');
  });
});
