import { Page, Locator } from '@playwright/test';

export class LoginPage {
  private page: Page;
// Locators
  private signuporLoginNavigation: Locator;
  private signupName: Locator;
  private signupEmail: Locator;
  private signupButton: Locator;
  private genderMale: Locator;
  private password: Locator;
  private daySelect: Locator;
  private monthSelect: Locator;
  private yearSelect: Locator;
  private newsletterCheckbox: Locator;
  private optinCheckbox: Locator;
  private firstName: Locator;
  private lastName: Locator;
  private company: Locator;
  private address1: Locator;
  private address2: Locator;
  private countrySelect: Locator;
  private state: Locator;
  private city: Locator;
  private zipcode: Locator;
  private mobileNumber: Locator;
  private createAccountButton: Locator;
  private continueButton: Locator;
  private loggedInAs: Locator;
  private deleteAccountLink: Locator;


  constructor(page: Page) {
    this.page = page;
    this.signuporLoginNavigation = page.locator('a[href="/login"]');
    this.signupName = page.locator('[data-qa="signup-name"]');
    this.signupEmail = page.locator('[data-qa="signup-email"]');
    this.signupButton = page.locator('[data-qa="signup-button"]');
    this.genderMale = page.locator('[for="id_gender1"]');
    this.password = page.locator('[data-qa="password"]');
    this.daySelect = page.locator('select[data-qa="days"]');
    this.monthSelect = page.locator('select[data-qa="months"]');
    this.yearSelect = page.locator('select[data-qa="years"]');
    this.newsletterCheckbox = page.locator('[for="newsletter"]');
    this.optinCheckbox = page.locator('[for="optin"]');
    this.firstName = page.locator('[data-qa="first_name"]');
    this.lastName = page.locator('[data-qa="last_name"]');
    this.company = page.locator('[data-qa="company"]');
    this.address1 = page.locator('[data-qa="address"]');
    this.address2 = page.locator('[data-qa="address2"]');
    this.countrySelect = page.locator('[data-qa="country"]');
    this.state = page.locator('[data-qa="state"]');
    this.city = page.locator('[data-qa="city"]');
    this.zipcode = page.locator('[data-qa="zipcode"]');
    this.mobileNumber = page.locator('[data-qa="mobile_number"]');
    this.createAccountButton = page.locator('[data-qa="create-account"]');
    this.continueButton = page.locator('[data-qa="continue-button"]');
    this.loggedInAs = page.locator('a:has-text(" Logged in as ")');
    this.deleteAccountLink = page.locator('a[href="/delete_account"]');
  }

  async navigateToSignupLogin() {
    await this.signuporLoginNavigation.click();
  }

  async fillSignupDetails(name: string, email: string) {
    await this.signupName.fill(name);
    await this.signupEmail.fill(email);
    await this.signupButton.click();
  }
  
async fillAccountInformation(password: string, day: string, month: string, year: string) {
    await this.genderMale.check();
    await this.password.fill(password);
    await this.daySelect.selectOption(day);
    await this.monthSelect.selectOption(month);
    await this.yearSelect.selectOption(year);
    await this.newsletterCheckbox.check();
    await this.optinCheckbox.check();
  }


async fillAddressInformation(firstName: string, lastName: string, company: string, address1: string, address2: string, country: string, state: string, city: string, zipcode: string, mobile: string) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.company.fill(company);
    await this.address1.fill(address1);
    await this.address2.fill(address2);
    await this.countrySelect.selectOption(country);
    await this.state.fill(state);
    await this.city.fill(city);
    await this.zipcode.fill(zipcode);
    await this.mobileNumber.fill(mobile);
  }

  async createAccount() {
    await this.createAccountButton.click();
  }

  async continueAfterCreation() {
    await this.continueButton.click();
  }

  async deleteAccount() {
    await this.deleteAccountLink.click();
    await this.continueButton.click();
  }




 
}
