Feature: Product Search functionality

  @smoke @Key:Search_01
  Scenario: Search for a specific product
    Given I navigate to the Shopify store
    When I search for the product "<searchTerm>"
    Then I should see search results containing "<searchTerm>"

  @smoke @Key:Search_Invalid_01
  Scenario: Search for invalid product (watch)
    Given I navigate to the Shopify store
    When I search for the product "<searchTerm>"
    Then I should see a "No results found" message for "<searchTerm>"

  @smoke @Key:Search_Invalid_02
  Scenario: Search for invalid product (123)
    Given I navigate to the Shopify store
    When I search for the product "<searchTerm>"
    Then I should see a "No results found" message for "<searchTerm>"

  @smoke @Key:Search_Invalid_03
  Scenario: Search for invalid product (emoji)
    Given I navigate to the Shopify store
    When I search for the product "<searchTerm>"
    Then I should see a "No results found" message for "<searchTerm>"

  @smoke @Key:Search_Empty_01
  Scenario: Search with empty space
    Given I navigate to the Shopify store
    When I search for the product "<searchTerm>"
    Then I should see a "No search performed" message
