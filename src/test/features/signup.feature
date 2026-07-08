Feature: User Registration

  @smoke @Key:Signup_01
  Scenario: Successfully register a new user account
    Given I navigate to the Shopify store
    When I click on the Sign up link
    Then I should be on the registration page
    When I fill out the registration form with "<FirstName>", "<LastName>", "<Email>", and "<Password>"
    And I submit the registration form


  @Key:Signup_Blank_01
  Scenario: Fail to register with blank fields
    Given I navigate to the Shopify store
    When I click on the Sign up link
    Then I should be on the registration page
    When I fill out the registration form with "<FirstName>", "<LastName>", "<Email>", and "<Password>"
    And I submit the registration form
    Then I should see a server error message containing "<expectedError>"

  @Key:Signup_Blank_Names_01
  Scenario: Fail to register with blank first and last names
    Given I navigate to the Shopify store
    When I click on the Sign up link
    Then I should be on the registration page
    When I fill out the registration form with "<FirstName>", "<LastName>", "<Email>", and "<Password>"
    And I submit the registration form
    Then I should see a server error message containing "<expectedError>"


  @Key:Signup_Existing_01
  Scenario: Fail to register with an already registered email
    Given I navigate to the Shopify store
    When I click on the Sign up link
    Then I should be on the registration page
    When I fill out the registration form with "<FirstName>", "<LastName>", "<Email>", and "<Password>"
    And I submit the registration form
    Then I should see a server error message containing "<expectedError>"

 
  @Key:Signup_ShortPass_01
  Scenario: Fail to register with a short password
    Given I navigate to the Shopify store
    When I click on the Sign up link
    Then I should be on the registration page
    When I fill out the registration form with "<FirstName>", "<LastName>", "<Email>", and "<Password>"
    And I submit the registration form
    Then I should see a server error message containing "<expectedError>"
