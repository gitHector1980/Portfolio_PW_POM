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

        this.resultTestLoginPage = page.getByRole('link', { name: 'Test Login Page' });
        this.userName = page.getByRole('textbox', { name: 'Username' });
        this.testLoginPageDisplayed = page.getByRole('heading', { name: 'Test Login Page' });
        this.pwd = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.loginSuccessMessage = page.getByText('You logged into a secure area!');
        this.logOutButton = page.getByRole('link', { name: 'Logout' });
        this.loginErrorMessage = page.getByText('Your password is invalid!');

    }
    //3.Create methods to perform actions on the page
    async goToInputsPage() {
        await this.page.goto('https://practice.expandtesting.com/inputs');
    }
    async goToRegularPage() {
        await this.page.goto('https://practice.expandtesting.com/');
    }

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
    async closeBrowser() {
        await this.page.close();
    }

}