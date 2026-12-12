import { test, expect } from '@playwright/test';
import { InputPage } from './pages/InputPage';

test('Successful Login', async ({ page }) => {
  //Instantiate our Page Object
  const inputsPage = new InputPage(page);
  //Execute actions 
  //1-Launch the browser    
  await inputsPage.goToRegularPage();
  //2-Navigate to the page
  await inputsPage.clickOnTestLoginPageSection();
  //3-Verify that the login page is displayed successfully.
  await inputsPage.verifyTestLoginPageDisplayed();
  await expect(inputsPage.testLoginPageDisplayed).toHaveText('Test Login page for Automation Testing Practice');
  //4-Enter the username
  await inputsPage.enterUserName('practice');
  //5-Enter the password
  await inputsPage.enterPassword('SuperSecretPassword!');
  //6-Click on the login button
  await inputsPage.clickLoginButton();
  //7-Verify that the user is redirected to the secure page.
  await expect(inputsPage.loginSuccessMessage).toBeVisible();
  //8-Confirm success message "You logged into a secure area!" is visible
  await expect(inputsPage.loginSuccessMessage).toHaveText('You logged into a secure area!');
  //9-Verify that a Logout button is displayed.
  await expect(inputsPage.logOutButton).toBeVisible();
  await expect(inputsPage.logOutButton).toHaveText('Logout');
  //await inputsPage.cerrarBrowser(); 
});
test('Invalid Username', async ({ page }) => {
  //Instantiate our Page Object
  const inputsPage = new InputPage(page);
  //Execute actions
  //1-Launch the browser    
  await inputsPage.goToRegularPage();
  await inputsPage.clickOnTestLoginPageSection();
  //2-Verify that the login page is displayed successfully.
  await inputsPage.verifyTestLoginPageDisplayed();
  await expect(inputsPage.testLoginPageDisplayed).toHaveText('Test Login page for Automation Testing Practice');
  //3-Enter an invalid username
  await inputsPage.enterUserName('invalidUser');
  //4-Enter the password
  await inputsPage.enterPassword('SuperSecretPassword!');
  //5-Click on the login button
  await inputsPage.clickLoginButton();
  //6-Verify that an error message is displayed.
  await expect(inputsPage.loginErrorMessage).toBeVisible();
  //7-Confirm error message "Your password is invalid!" is visible
  await expect(inputsPage.loginErrorMessage).toHaveText('Your password is invalid!');
  //8-Ensure the user remains on the login page.
  await inputsPage.verifyTestLoginPageDisplayed();
  await expect(inputsPage.testLoginPageDisplayed).toHaveText('Test Login page for Automation Testing Practice');
  //await inputsPage.cerrarBrowser();  
});
test('Invalid Password', async ({ page }) => {
  //Instantiate our Page Object
  const inputsPage = new InputPage(page);
  //Execute actions
  //1-Launch the browser    
  await inputsPage.goToRegularPage();
  await inputsPage.clickOnTestLoginPageSection();
  //2-Verify that the login page is displayed successfully.
  await inputsPage.verifyTestLoginPageDisplayed();
  //3-Enter the username
  await inputsPage.enterUserName('practice');
  //4-Enter an invalid password
  await inputsPage.enterPassword('invalidPassword');
  //5-Click on the login button
  await inputsPage.clickLoginButton();
  //6-Verify that an error message is displayed.
  await expect(inputsPage.loginErrorMessage).toBeVisible();
  //7-Confirm error message "Your password is invalid!" is visible
  await expect(inputsPage.loginErrorMessage).toHaveText('Your password is invalid!');
  //8-Ensure the user remains on the login page.
  await inputsPage.verifyTestLoginPageDisplayed();
  await expect(inputsPage.testLoginPageDisplayed).toHaveText('Test Login page for Automation Testing Practice');
  //await inputsPage.closeBrowser();  
});  