import { test, expect } from '@playwright/test';
import { InputPage } from './pages/InputPage';

test('Web Inputs test', async ({ page }) => {
  //Instantiate our Page Object
  const inputsPage = new InputPage(page);

  //Execute actions
  await inputsPage.goToInputsPage();
  await expect(inputsPage.title).toHaveText('Web inputs page for Automation Testing Practice');
  //Fill up the form with the data
  await inputsPage.fillUpForm(
    3,
    'QA Testing',
    'Automation Testing Practice',
    '2033-01-01');

  //leave the assertions (validations) in the test
  await expect(inputsPage.numberInput).toHaveValue('3');
  await expect(inputsPage.inputText).toHaveValue('QA Testing');
  await expect(inputsPage.inputPassword).toHaveValue('Automation Testing Practice');
  await expect(inputsPage.inputDate).toHaveValue('2033-01-01');

  //Perform click on the button to display the data
  await inputsPage.showInputs();

  //Validate that the modal is displayed
  await expect(page.locator('#result')).toBeVisible();

  //Validate that the data is displayed in the modal
  await expect(page.getByText('3', { exact: true })).toHaveText('3');
  await expect(page.getByText('QA Testing')).toHaveText('QA Testing');
  await expect(page.locator('#output-password')).toHaveText('Automation Testing Practice');
  await expect(page.getByText('2033-01-01')).toHaveText('2033-01-01');

  //Clean up inputs
  await inputsPage.cleanUpInputs();

  //Validate that the data is cleared
  await expect(inputsPage.inputText).toHaveValue('');
  await expect(inputsPage.inputPassword).toHaveValue('');
  await expect(inputsPage.inputDate).toHaveValue('');

  //Close browser
  //await inputsPage.closeBrowser();
});
