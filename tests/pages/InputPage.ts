import { Page, Locator } from "@playwright/test";
export class InputPage {
    //1.Declare properties and variables from their type (TypeScript)
    //First block of properties for the Web Inputs page
    readonly page: Page;
    readonly page2: Locator;
    readonly title: Locator;
    readonly numberInput: Locator;
    readonly inputText: Locator;
    readonly inputPassword: Locator;
    readonly inputDate: Locator;
    readonly displayInputs: Locator;
    readonly clearInputs: Locator;
    //Second block of properties for the Test Login page
    readonly resultTestLoginPage: Locator;
    readonly testLoginPageDisplayed: Locator;
    readonly userName: Locator;
    readonly pwd: Locator;
    readonly loginButton: Locator;
    readonly loginSuccessMessage: Locator;
    readonly logOutButton: Locator;    
    readonly loginErrorMessage: Locator;
    //Third block of properties for the Registered User page
    readonly registeredUserSection: Locator;
    readonly registeredUserPageDisplayed: Locator;
    readonly registeredUserName: Locator;
    readonly registeredPassword: Locator;
    readonly confirmPassword: Locator;
    readonly registerButton: Locator;

    //2.Initialize the properties in the constructor   
    constructor(page: Page) {
        this.page = page;
        this.page2 = page.locator('https://practice.expandtesting.com/');
        this.title = page.locator('h1');
        this.numberInput = page.getByRole('spinbutton', { name: 'Input: Number' });
        this.inputText = page.getByRole('textbox', { name: 'Input: Text' });
        this.inputPassword = page.getByRole('textbox', { name: 'Input: Password' });
        this.inputDate = page.getByRole('textbox', { name: 'Input: Date' });
        this.displayInputs = page.getByRole('button', { name: 'Display Inputs' });
        this.clearInputs = page.getByRole('button', { name: 'Clear Inputs' });
        //Test Login page properties
        this.resultTestLoginPage = page.getByRole('link', { name: 'Test Login Page' });
        this.userName = page.getByRole('textbox', { name: 'Username' });
        this.testLoginPageDisplayed = page.getByRole('heading', { name: 'Test Login Page' });
        this.pwd = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.loginSuccessMessage = page.getByText('You logged into a secure area!');
        this.logOutButton = page.getByRole('link', { name: 'Logout' });
        this.loginErrorMessage = page.getByText('Your password is invalid!');
        //Registered User page properties
        this.registeredUserSection = page.getByRole('link', { name: 'Test Register Page' });
        this.registeredUserPageDisplayed = page.getByRole('heading', { name: 'Test Register page for Automation Testing Practice' });
        this.registeredUserName = page.getByRole('textbox', { name: 'Username' });
        this.registeredPassword = page.getByRole('textbox', { name: 'Password', exact: true });
        this.confirmPassword = page.getByRole('textbox', { name: 'Confirm Password' });
        this.registerButton = page.getByRole('button', { name: 'Register' });

    }
    //3.Create methods to perform actions on the page
    async goToInputsPage() {
        await this.page.goto('https://practice.expandtesting.com/inputs');
    }
    async goToRegularPage() {
        await this.page.goto('https://practice.expandtesting.com');
    }
    //Methods to fill up the form with the specified number of times, text, password, and date
    async fillUpForm(veces: number, texto: string, password: string, fecha: string) {
        for (let i = 0; i < veces; i++) {
            await this.numberInput.press('ArrowUp');
        }
        await this.inputText.fill(texto);
        await this.inputPassword.fill(password);
        await this.inputDate.fill(fecha);
    }
    async showInputs() {
        await this.displayInputs.click();
    }
    async cleanUpInputs() {
        await this.clearInputs.click();
    }
    async clickOnTestLoginPageSection() {
        await this.resultTestLoginPage.click();
    }
    //Methods to verify that the Test Login page is displayed
    async verifyTestLoginPageDisplayed() {
        await this.testLoginPageDisplayed.isVisible();
    }
    async enterUserName(username: string) {
        await this.userName.fill(username);
    }
    async enterPassword(password: string) {
        await this.pwd.fill(password);
    }
    async clickLoginButton() {
        await this.loginButton.click();
    }
    async getLoginSuccessMessage() {
        return await this.loginSuccessMessage.textContent();
    }
    async verifyLogOutButton() {
        // Implementation for verifying the log out button
        await this.logOutButton.textContent(); // Example action, you can modify as needed
    }
    async getLoginErrorMessage() {
        return await this.loginErrorMessage.textContent();
    }
    //Methods for the Registered User page
    async clickOnRegisteredUserSection() {
        await this.registeredUserSection.click();
    }
    async verifyRegisteredUserPageDisplayed() {
        await this.registeredUserSection.isVisible();
    }
    async enterRegisteredUserName(username: string) {
        await this.registeredUserName.fill(username);
    }
    async enterRegisteredPassword(password: string) {
        await this.registeredPassword.fill(password);
    }
    async confirmedPassword(confirmPassword: string) {
        await this.confirmPassword.fill(confirmPassword);
    }
    async clickRegisterButton() {
        await this.registerButton.click();
    }   
    async closeBrowser() {
        await this.page.close();
    }

}