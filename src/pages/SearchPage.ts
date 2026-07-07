import { Page } from "@playwright/test";
import PlaywrightWrapper from "../helper/wrapper/PlaywrightWrapper";
import Assert from "../helper/wrapper/assert";

export class SearchPage {
  private wrapper: PlaywrightWrapper;
  private assert: Assert;

  // Locators for elements on the Shopify store based on provided HTML
  private searchInput = "#search-field"; // The search text box
  private searchSubmit = "#search-submit"; // The search submit button or icon
  private searchResults = ".product-grid h3"; // Product title inside the search results grid

  constructor(page: Page) {
    this.wrapper = new PlaywrightWrapper(page);
    this.assert = new Assert(page);
  }

  async navigateToStore() {
    await this.wrapper.goto("https://sauce-demo.myshopify.com/", { 
      waitUntil: "domcontentloaded", 
      timeout: 60000 
    });
  }

  async searchForProduct(productName: string) {
    // 1. Type the product name ("sandal") into the search field
    await this.wrapper.type(this.searchInput, productName);

    // 2. Click the search submit button
    await this.wrapper.click(this.searchSubmit);
  }

  async verifySearchResults(productName: string) {
    // Get all product titles that appear on the screen
    const products = await this.wrapper.getElementsText(this.searchResults);
    
    // Assert that the array contains the product name
    await this.assert.assertArrayContains(products, productName);
  }
}
