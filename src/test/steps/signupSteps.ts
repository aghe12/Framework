import { Then, When } from "@cucumber/cucumber";
import { SignupPage } from "../../pages/SignupPage";
import { fixture } from "../../support/pageFixture";

let signupPage: SignupPage;

// We can reuse the "Given I navigate to the Shopify store" step from searchSteps.ts,
// so we don't need to define it again here to avoid duplicate step definition errors!
// But we need to initialize the SignupPage before we use it.
// A good practice is to initialize the page object in a Before hook or right inside the When step if it's specific.

When("I click on the Sign up link", async function () {
  // Initialize it here for this specific flow
  signupPage = new SignupPage(fixture.page);
  await signupPage.clickSignUpLink();
});

Then("I should be on the registration page", async function () {
  await signupPage.verifyRegistrationPage();
});

When(
  "I fill out the registration form with {string}, {string}, {string}, and {string}",
  async function (
    firstName: string,
    lastName: string,
    email: string,
    pass: string,
  ) {
    await signupPage.fillRegistrationForm(firstName, lastName, email, pass);
  },
);

When("I submit the registration form", async function () {
  await signupPage.submitRegistration();
});

Then("I should see a server error message containing {string}", async function (expectedError: string) {
  await signupPage.verifyServerErrorMessage(expectedError);
});
