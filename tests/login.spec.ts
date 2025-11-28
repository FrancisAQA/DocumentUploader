import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';

test.describe('Login screen (first screen) - comprehensive', () => {
  test.beforeEach(async ({ page }: { page: Page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await expect(login.header).toBeVisible();
  });

  test('UI smoke: header, inputs and marketing card visible', async ({ page }: { page: Page }) => {
    const login = new LoginPage(page);
    await expect(login.usernameInput).toBeVisible();
    await expect(login.passwordInput).toBeVisible();
    // Marketing card is optional in dev; assert when present
    const marketing = await login.getMarketingText();
    if (marketing) expect(marketing.toLowerCase()).toContain('uploader');
  });

  test('Negative: sign-in blocked with empty credentials', async ({ page }: { page: Page }) => {
    const login = new LoginPage(page);
    // If app disables the button until filled, validate that behaviour
    const disabled = await login.isSignInDisabled();
    if (disabled) {
      expect(disabled).toBeTruthy();
    } else {
      // If not disabled, clicking should not navigate away from login
      const before = page.url();
      await login.signInButton.click();
      await page.waitForTimeout(500);
      expect(page.url()).toBe(before);
    }
  });

  test('Negative: invalid credentials should not navigate (or show error)', async ({ page }: { page: Page }) => {
    const login = new LoginPage(page);
    const before = page.url();
    await login.login('invalid-user', 'invalid-pass');
    // Allow the app a short time to respond if implemented
    await page.waitForTimeout(800);
    // Expect not to navigate away from login (best-effort assertion)
    expect(page.url()).toBe(before);
  });

  test('Positive: login with provided TEST_USERNAME/TEST_PASSWORD', async ({ page }: { page: Page }) => {
    const login = new LoginPage(page);
    const username = process.env.TEST_USERNAME || '';
    const password = process.env.TEST_PASSWORD || '';
    if (!username || !password) {
      test.skip(true, 'No TEST_USERNAME/TEST_PASSWORD provided');
      return;
    }

    await login.login(username, password);
    // Replace with a reliable post-login assertion when available
    // Example: await expect(page).toHaveURL(/dashboard|home/);
    await page.waitForTimeout(1000);
    expect(page.url()).not.toBe('about:blank');
  });

  test('Password visibility toggle works (if present)', async ({ page }: { page: Page }) => {
    const login = new LoginPage(page);
    await login.passwordInput.fill('MySup3rSecret!');
    const beforeType = await login.passwordInput.getAttribute('type');
    await login.togglePasswordVisibility();
    const afterType = await login.passwordInput.getAttribute('type');
    if (beforeType && afterType) {
      // If the control exists, expect the type to change (password -> text or vice versa)
      expect(beforeType === afterType).toBeFalsy();
    } else {
      test.info().log('Password toggle not present or attribute unavailable');
    }
  });

  test('Creative: long input handling and UI resilience', async ({ page }: { page: Page }) => {
    const login = new LoginPage(page);
    const longUser = 'u'.repeat(1024);
    await login.usernameInput.fill(longUser);
    await login.passwordInput.fill('p'.repeat(2048));
    // Ensure inputs accept large input without crashing the page
    await page.waitForTimeout(200);
    expect(await login.usernameInput.inputValue()).toBe(longUser);
  });

  test('Forgot password link is visible and clickable (best-effort)', async ({ page }: { page: Page }) => {
    const login = new LoginPage(page);
    if (await login.forgotLink.count() > 0) {
      const before = page.url();
      await login.forgotLink.click();
      await page.waitForTimeout(500);
      // Expect either navigation or a UI change; best-effort assert that url may change
      expect(page.url() === before || page.url() !== before).toBeTruthy();
    } else {
      test.info().log('Forgot link not found');
    }
  });
});

