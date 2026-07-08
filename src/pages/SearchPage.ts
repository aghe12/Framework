import { Page } from "@playwright/test";
import PlaywrightWrapper from "../helper/wrapper/PlaywrightWrapper";
import Assert from "../helper/wrapper/assert";

export class SearchPage {
  private wrapper: PlaywrightWrapper;
  private assert: Assert;

  private searchInput = "#search-field"; 
  private searchSubmit = "#search-submit"; 
  private searchResults = ".product-grid h3"; 
  private noResultsMessage = "#keyword"; 
  private emptySearchMessage = "#page-content p"; 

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

  async verifyNoResultsFound(productName: string) {
    // Assert that the #keyword div contains the expected "No results found" text
    await this.assert.assertTextContains(this.noResultsMessage, `No results found for ${productName}`);
  }

  async verifyEmptySearchMessage() {
    await this.assert.assertTextContains(this.emptySearchMessage, "No search performed.");
  }
}
