import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import LoginPage from "../../pages/loginPage";

const loginPage = new LoginPage();

Given('user launch the application', function(){
loginPage.navigate();
});

When('enter the username{string} and password{string}',function(username:string,password:string){
loginPage.enterUsername(username);
loginPage.enterPassword(password);
});

When('clicks on "Login" button',function(){
loginPage.clickonLoginButton();
});

When('add the product in the Cart', function(){
    loginPage.clickonAddCart();
}) 

When('user verified the "Remove" button is getting displayed',function(){
    loginPage.verifyRemoveButtonIsVisible();
})

When('user clicks on shopping cart',function(){
    loginPage.clickOnShoppingCartLink();
})

When('user clicks on checkout',function(){
    loginPage.clickOnCheckOutButton();
}) 

When('user enters firstname{string},lastname{string} and pincode{string}', function(firstName:string,lastName:string,PostalCode:string){
    loginPage.enterFirstName(firstName);
    loginPage.enterLastName(lastName);
    loginPage.enterPinCode(PostalCode);
}) 

When('user clicks on "Continue" button', function(){
    loginPage.clickOnContinueButton();
}) 

Then('user clicks on "Finish" button',function(){
    loginPage.clickOnFinishButton();
}) 



