// tests/ui/login.spec.ts
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/Login.page';
import { loadTestData } from '../../src/utills/dataProvider';

const testData = loadTestData('register.json');

test.describe('Test Case 1: Register User', () => {
  test.beforeEach(async ({ page }) => {
     await page.goto(process.env.BASE_URL!);
    await expect(page).toHaveTitle('Automation Exercise');
  });

  test('Register a new user', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Navigate to signup page
    await loginPage.navigateToSignupLogin();
    await expect(page.locator('h2:has-text("New User Signup!")')).toHaveText('New User Signup!');

    // Fill signup details
    await loginPage.fillSignupDetails(testData.name, testData.email);
    await expect(page.locator('h2:has-text("Enter Account Information")')).toHaveText('Enter Account Information');

    // Fill account information
    await loginPage.fillAccountInformation(testData.password, testData.day, testData.month, testData.year);

    // Fill address information
    await loginPage.fillAddressInformation(
      testData.firstName,
      testData.lastName,
      testData.company,
      testData.address1,
      testData.address2,
      testData.country,
      testData.state,
      testData.city,
      testData.zipcode,
      testData.mobile
    );

    // Create account
    await loginPage.createAccount();
    await expect(page.locator('h2:has-text("Account Created!")')).toHaveText('Account Created!');

    // Continue after creation (optional cleanup can be added here if needed)
    await loginPage.continueAfterCreation();
  });
});