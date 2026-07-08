import { Page } from "@playwright/test";
import PlaywrightWrapper from "../helper/wrapper/PlaywrightWrapper";
import Assert from "../helper/wrapper/assert";

export class SignupPage {
  private wrapper: PlaywrightWrapper;
  private assert: Assert;

  // Locators
  private signUpLink = "a#customer_register_link:has-text('Sign up')"; // The link to go to the register page
  private pageTitle = "h1.accounts-title";
  private firstNameInput = "input#first_name";
  private lastNameInput = "input#last_name";
  private emailInput = "input#email";
  private passwordInput = "input#password";
  private submitButton = ".action_bottom input[type='submit']";
  private serverErrorMessage = ".errors ul li";

  constructor(private page: Page) {
    this.wrapper = new PlaywrightWrapper(page);
    this.assert = new Assert(page);
  }

  async navigateToStore() {
    await this.wrapper.goto("https://sauce-demo.myshopify.com/", { 
      waitUntil: "domcontentloaded", 
      timeout: 60000 
    });
  }

  async clickSignUpLink() {
    await this.wrapper.click(this.signUpLink);
  }

  async verifyRegistrationPage() {
    // Assert that we are on the registration page by checking the H1 text
    await this.assert.assertTextContains(this.pageTitle, "Create Account");
  }

  async fillRegistrationForm(firstName: string, lastName: string, email: string, pass: string) {
    await this.wrapper.type(this.firstNameInput, firstName);
    await this.wrapper.type(this.lastNameInput, lastName);
    await this.wrapper.type(this.emailInput, email);
    await this.wrapper.type(this.passwordInput, pass);
  }

  async submitRegistration() {
    await this.wrapper.click(this.submitButton);
  }

  async verifyServerErrorMessage(expectedError: string) {
    // Some pages might return multiple <li> errors, we just want to ensure our expected one is there
    // If we only expect one or want to check if ANY of them contain the text:
    const errorElements = await this.wrapper.getElementsText(this.serverErrorMessage);
    await this.assert.assertArrayContains(errorElements, expectedError);
  }
}
