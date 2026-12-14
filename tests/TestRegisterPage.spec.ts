import { test, expect } from '@playwright/test';
import { InputPage } from './pages/InputPage';

test('Register New User', async ({ page }) => {
    // Instantiate our Page Object
    const inputsPage = new InputPage(page);

    // 1 - Launch the browser
    await inputsPage.goToRegularPage();

    // 2 - Navigate to the Registered User section
    await inputsPage.clickOnRegisteredUserSection();

    // 3 - Verify that the Registered User page is displayed successfully
    await inputsPage.verifyRegisteredUserPageDisplayed();
    await expect(inputsPage.registeredUserPageDisplayed)
        .toHaveText('Test Register page for Automation Testing Practice');

    // Use a unique username so reruns do not conflict with an existing account
    const uniqueUsername = `newuseRName-${Date.now()}`;

    // 4 - Enter a unique username, password, and confirm the password
    await inputsPage.enterRegisteredUserName(uniqueUsername);
    await inputsPage.enterRegisteredPassword('newpassword');
    await inputsPage.confirmedPassword('newpassword');

    // 5 - Click on the Register button
    await inputsPage.clickRegisterButton();

    // Wait for the registration response and verify a success indication
    const successMessage = page.getByText(/success(?:fully)?|registered(?: successfully)?|thank you/i)
        .filter({ visible: true });
    await expect(successMessage.first()).toBeVisible({ timeout: 15_000 });
});