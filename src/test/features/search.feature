Feature: Product Search functionality

  @smoke
  Scenario: Search for a specific product
    Given I navigate to the Shopify store
    When I search for the product "sandal"
    Then I should see search results containing "sandal"
