import { Given, When, Then } from "@cucumber/cucumber";
import { fixture } from "../../support/pageFixture";
import { SearchPage } from "../../pages/SearchPage";

let searchPage: SearchPage;

Given('I navigate to the Shopify store', async function () {
    searchPage = new SearchPage(fixture.page);
    await searchPage.navigateToStore();
});

When('I search for the product {string}', async function (productName: string) {
    await searchPage.searchForProduct(productName);
});

Then('I should see search results containing {string}', async function (productName: string) {
    await searchPage.verifySearchResults(productName);
});
