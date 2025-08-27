class LoginPage{

elements={
    userName: 'input[placeholder="Username"]',
    password: 'input[placeholder="Password"]',
    loginButton: '#login-button',
    sauceLabBackpack: '#add-to-cart-sauce-labs-backpack',
    removeSauceLabPack: '#remove-sauce-labs-backpack',
    shoppingCarLink: '.shopping_cart_link',
    checkoutButton: '#checkout',
    firstName: '#first-name',
    lastName: '#last-name',
    postalCode: '#postal-code',
    continueButton: '#continue',
    finishButton: '#finish'
};

navigate(){
    cy.visit('https://www.saucedemo.com/')
}

enterUsername(userName){
    cy.get(this.elements.userName).type(userName);
}

enterPassword(password){
    cy.get(this.elements.password).type(password);
}

clickonLoginButton(){
    cy.get(this.elements.loginButton).click({force:true})
}

clickonAddCart(){ 
    cy.get(this.elements.sauceLabBackpack).click();
}

verifyRemoveButtonIsVisible(){
    cy.get(this.elements.removeSauceLabPack).should('be.visible');

}

clickOnShoppingCartLink(){
    cy.get(this.elements.shoppingCarLink).click();
}

clickOnCheckOutButton(){
    cy.get(this.elements.checkoutButton).click();
}

enterFirstName(firstName){
    cy.get(this.elements.firstName).type(firstName);
}

enterLastName(lastName){
    cy.get(this.elements.lastName).type(lastName);

}

enterPinCode(postalCode){
    cy.get(this.elements.postalCode).type(postalCode);

}
clickOnContinueButton(){
    cy.get(this.elements.continueButton).click();
}

clickOnFinishButton(){
    cy.get(this.elements.finishButton).click();
}
}

export default LoginPage;
