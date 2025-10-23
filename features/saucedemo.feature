Feature: Saucedemo shopping and login flows

  Background:
    Given the user is on the saucedemo login page

  @ui @login
  Scenario: Successful login with valid credentials
    When the user logs in with username "standard_user" and password "secret_sauce"
    Then the user should see the inventory page

  @ui @login-negative
  Scenario: Failed login with invalid password
    When the user logs in with username "standard_user" and password "wrong_password"
    Then the login error message should be visible

  @ui @sorting
  Scenario: Sort products by price low to high
    When the user logs in with username "standard_user" and password "secret_sauce"
    And the user sorts products by "Price (low to high)"
    Then the product list should be sorted by price ascending

  @ui @checkout
  Scenario: Add product to cart and complete checkout
    When the user logs in with username "standard_user" and password "secret_sauce"
    And the user adds item "Sauce Labs Backpack" to the cart
    And the user opens the cart
    When the user proceeds to checkout with first name "Nurul", last name "Luthfiyah" and postal code "12345"
    Then the order overview should show item "Sauce Labs Backpack"
    When the user completes checkout
    Then the order completion message should be displayed
