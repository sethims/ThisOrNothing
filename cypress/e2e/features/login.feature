Feature: Login Functionality

Scenario: Login and Add Item in your Cart
   
Given user launch the application
And enter the username"standard_user" and password"secret_sauce"
And clicks on "Login" button
And add the product in the Cart
And user verified the "Remove" button is getting displayed
And user clicks on shopping cart
And user clicks on checkout
And user enters firstname"Mohit",lastname"Sethi" and pincode"110088"
And user clicks on "Continue" button
Then user clicks on "Finish" button

